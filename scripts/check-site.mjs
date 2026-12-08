import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { preview } from "vite";

const require = createRequire(import.meta.url);
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const checkPort = Number(process.env.SITE_CHECK_PORT || 4173);
const playwrightCandidates = [
  process.env.PLAYWRIGHT_MODULE_PATH,
  "playwright",
  "C:/Users/a/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright",
].filter(Boolean);
const browserCandidates = [
  process.env.BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
].filter(Boolean);

const loadPlaywright = () => {
  for (const candidate of playwrightCandidates) {
    try {
      return require(candidate);
    } catch {
      // Try the next configured Playwright location.
    }
  }
  throw new Error(
    "Playwright was not found. Set PLAYWRIGHT_MODULE_PATH to its package directory.",
  );
};

const findBrowser = () => browserCandidates.find((candidate) => fs.existsSync(candidate));
const { chromium } = loadPlaywright();
const browserPath = findBrowser();

if (!fs.existsSync(path.join(projectRoot, "dist", "index.html"))) {
  throw new Error("dist/index.html is missing. Run the build before check:site.");
}

const checks = [];
const failures = [];
const assert = (name, condition, detail = "") => {
  checks.push({ name, passed: Boolean(condition), detail });
  if (!condition) failures.push(`${name}${detail ? `: ${detail}` : ""}`);
};

const server = await preview({
  root: projectRoot,
  configFile: false,
  logLevel: "silent",
  preview: {
    host: "127.0.0.1",
    port: checkPort,
    strictPort: true,
  },
});
const baseUrl = server.resolvedUrls?.local?.[0]?.replace(/\/$/, "");
const browser = await chromium.launch({
  headless: true,
  ...(browserPath ? { executablePath: browserPath } : {}),
});

try {
  if (!baseUrl) throw new Error("Vite preview did not expose a local URL.");

  for (const width of [1920, 1600, 1440, 1280, 1024, 768, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: width <= 720 ? 844 : 960 },
    });
    const runtimeErrors = [];
    page.on("pageerror", (error) => runtimeErrors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") runtimeErrors.push(message.text());
    });

    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.waitForTimeout(1200);

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      projectCount: document.querySelectorAll(".project-archive-card").length,
      projectCoverCount: document.querySelectorAll(".project-archive-cover").length,
      projectsHeight: Math.round(
        document.querySelector("#projects")?.getBoundingClientRect().height ?? 0,
      ),
      brokenImages: [...document.images].filter(
        (image) => image.complete && image.naturalWidth === 0,
      ).length,
    }));

    assert(`${width}px horizontal overflow`, metrics.scrollWidth <= metrics.innerWidth + 1, {
      scrollWidth: metrics.scrollWidth,
      innerWidth: metrics.innerWidth,
    });
    assert(`${width}px runtime errors`, runtimeErrors.length === 0, runtimeErrors.join(" | "));
    assert(`${width}px project cards`, metrics.projectCount === 6, metrics.projectCount);
    assert(
      `${width}px project covers`,
      metrics.projectCoverCount === 6,
      metrics.projectCoverCount,
    );
    assert(`${width}px broken images`, metrics.brokenImages === 0, metrics.brokenImages);
    if (width >= 1024) {
      assert(
        `${width}px compact project section`,
        metrics.projectsHeight < 2600,
        metrics.projectsHeight,
      );
    }

    const menuVisible = await page.locator(".mobile-menu-toggle").isVisible();
    assert(`${width}px menu visibility`, menuVisible === (width <= 720), menuVisible);
    const desktopNavVisible = await page.locator("#site-navigation").isVisible();
    assert(
      `${width}px primary navigation`,
      desktopNavVisible === (width > 720),
      desktopNavVisible,
    );

    if (width === 390) {
      const toggle = page.locator(".mobile-menu-toggle");
      await toggle.click();
      await page.waitForTimeout(100);
      assert(
        "390px menu opens",
        (await toggle.getAttribute("aria-expanded")) === "true" &&
          (await page.locator("#site-navigation").isVisible()),
      );

      await page.keyboard.press("Escape");
      await page.waitForTimeout(100);
      assert(
        "390px menu closes with Escape and restores focus",
        (await toggle.getAttribute("aria-expanded")) === "false" &&
          (await page.evaluate(
            () => document.activeElement?.classList.contains("mobile-menu-toggle"),
          )),
      );

      await toggle.click();
      await page.waitForTimeout(100);
      await page.locator('#site-navigation a[href="#about"]').click();
      await page.waitForTimeout(150);
      assert(
        "390px menu closes after navigation",
        (await toggle.getAttribute("aria-expanded")) === "false" &&
          (await page.evaluate(() => window.location.hash)) === "#about",
      );
    }

    await page.close();
  }

  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);

  const pdfResponse = await page.request.head(`${baseUrl}/assets/2026-portfolio.pdf`);
  assert("portfolio PDF available", pdfResponse.ok(), String(pdfResponse.status()));

  const trigger = page.locator(".project-archive-cover").first();
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await page.locator(".project-lightbox").waitFor();
  await page.waitForTimeout(100);

  assert(
    "lightbox focuses close control",
    await page.evaluate(
      () => document.activeElement?.getAttribute("aria-label") === "关闭项目详情",
    ),
  );
  assert(
    "lightbox shows project details",
    await page.evaluate(() => {
      const summary = document.querySelector("#lightbox-project-summary")?.textContent ?? "";
      const deliverables = document.querySelectorAll(
        ".lightbox-project-detail li",
      ).length;
      return summary.length > 20 && deliverables >= 4;
    }),
  );

  await page.keyboard.press("Shift+Tab");
  assert(
    "lightbox traps backward focus",
    await page.evaluate(
      () => document.activeElement?.closest(".lightbox-thumbnails") !== null,
    ),
  );

  await page.keyboard.press("Tab");
  assert(
    "lightbox traps forward focus",
    await page.evaluate(
      () => document.activeElement?.getAttribute("aria-label") === "关闭项目详情",
    ),
  );

  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(100);
  assert(
    "lightbox arrow navigation",
    (await page.locator(".lightbox-info-top span").nth(1).textContent())?.includes("02"),
  );

  await page.keyboard.press("Escape");
  await page.locator(".project-lightbox").waitFor({ state: "detached" });
  assert(
    "lightbox restores trigger focus",
    await page.evaluate(
      () =>
        document.activeElement?.classList.contains("project-archive-cover") === true,
    ),
  );

  await page.close();
} finally {
  await browser.close();
  await server.close();
}

console.log(
  JSON.stringify(
    {
      passed: checks.filter((check) => check.passed).length,
      failed: failures.length,
      checks,
    },
    null,
    2,
  ),
);

if (failures.length) process.exitCode = 1;
