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

if (!fs.existsSync(path.join(projectRoot, "dist", "404.html"))) {
  throw new Error("dist/404.html is missing. Run the build before check:site.");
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

const topLevelRoutes = [
  { path: "/", active: "首页", selector: "#home" },
  { path: "/works", active: "作品", selector: "#projects", projects: 6 },
  { path: "/profile", active: "个人信息", selector: "#about", sections: 2 },
  { path: "/contact", active: "联系", selector: "#contact" },
];

try {
  if (!baseUrl) throw new Error("Vite preview did not expose a local URL.");

  for (const width of [1920, 1600, 1440, 1280, 1024, 768, 390, 360]) {
    const page = await browser.newPage({
      viewport: { width, height: width <= 720 ? 844 : 960 },
    });
    const runtimeErrors = [];
    page.on("pageerror", (error) => runtimeErrors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") runtimeErrors.push(message.text());
    });

    for (const route of topLevelRoutes) {
      runtimeErrors.length = 0;
      await page.goto(`${baseUrl}${route.path}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(350);

      const metrics = await page.evaluate(
        ({ selector }) => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          innerHeight: window.innerHeight,
          sectionGutter: parseFloat(
            getComputedStyle(document.querySelector(".section-shell") ?? document.body)
              .paddingLeft,
          ),
          headerGutter: parseFloat(
            getComputedStyle(document.querySelector(".site-header")).paddingLeft,
          ),
          targetPresent: Boolean(document.querySelector(selector)),
          projectCount: document.querySelectorAll(".project-archive-card").length,
          projectCoverCount: document.querySelectorAll(".project-archive-cover").length,
          recommendationCount: document.querySelectorAll(".project-recommend").length,
          themeCount: document.querySelectorAll(".project-archive-theme").length,
          homeRecommendationCount: document.querySelectorAll(
            "#recommended .project-archive-card",
          ).length,
          projectCardLinkCount: document.querySelectorAll(".project-card-link").length,
          briefPresent: Boolean(document.querySelector("#brief")),
          briefStats: document.querySelectorAll(".brief-stats > div").length,
          briefFocus: document.querySelectorAll(".brief-focus article").length,
          resumeLinkPresent: Boolean(
            document.querySelector('a[href*="zhang-haoxin-resume.pdf"]'),
          ),
          homeSectionHeights: ["home", "brief", "recommended"].map((id) => {
            const section = document.getElementById(id);
            return section ? Math.round(section.getBoundingClientRect().height) : 0;
          }),
          sectionCount: document.querySelectorAll("main > section").length,
          navCount: document.querySelectorAll("#site-navigation a").length,
          projectColumns: getComputedStyle(
            document.querySelector(".project-archive-grid") ?? document.body,
          ).gridTemplateColumns.split(" ").filter(Boolean).length,
          aboutColumns: getComputedStyle(
            document.querySelector(".about-grid") ?? document.body,
          ).gridTemplateColumns.split(" ").filter(Boolean).length,
          capabilityColumns: getComputedStyle(
            document.querySelector(".capability-grid") ?? document.body,
          ).gridTemplateColumns.split(" ").filter(Boolean).length,
          visibleContactLines: [...document.querySelectorAll(".contact-details .contact-line")].filter(
            (element) => element.getClientRects().length > 0,
          ).length,
          active: [...document.querySelectorAll("#site-navigation a")].find(
            (link) => link.getAttribute("aria-current") === "page",
          )?.textContent.trim(),
          footerPresent: Boolean(document.querySelector(".site-footer")),
          brokenImages: [...document.images].filter(
            (image) => image.complete && image.naturalWidth === 0,
          ).length,
        }),
        { selector: route.selector },
      );

      assert(`${width}px ${route.path} horizontal overflow`, metrics.scrollWidth <= metrics.innerWidth + 1, {
        scrollWidth: metrics.scrollWidth,
        innerWidth: metrics.innerWidth,
      });
      assert(`${width}px ${route.path} runtime errors`, runtimeErrors.length === 0, runtimeErrors.join(" | "));
      assert(`${width}px ${route.path} content`, metrics.targetPresent);
      const minimumGutter = width > 1100 ? 40 : width > 720 ? 24 : 18;
      assert(
        `${width}px ${route.path} side gutters`,
        metrics.sectionGutter >= minimumGutter &&
          Math.abs(metrics.sectionGutter - metrics.headerGutter) < 1,
        { sectionGutter: metrics.sectionGutter, headerGutter: metrics.headerGutter },
      );
      assert(`${width}px ${route.path} active navigation`, metrics.active === route.active, metrics.active);
      assert(`${width}px ${route.path} four primary links`, metrics.navCount === 4, metrics.navCount);
      assert(`${width}px ${route.path} shared footer`, metrics.footerPresent);
      assert(`${width}px ${route.path} broken images`, metrics.brokenImages === 0, metrics.brokenImages);

      if (route.projects) {
        assert(`${width}px project cards`, metrics.projectCount === 6, metrics.projectCount);
        assert(`${width}px project covers`, metrics.projectCoverCount === 6, metrics.projectCoverCount);
        assert(`${width}px whole-card links`, metrics.projectCardLinkCount === 6, metrics.projectCardLinkCount);
        assert(`${width}px recommended badges`, metrics.recommendationCount === 3, metrics.recommendationCount);
        assert(`${width}px project themes`, metrics.themeCount === 6, metrics.themeCount);
        const expectedColumns = width <= 720 ? 1 : width <= 1100 ? 2 : 3;
        assert(`${width}px project columns`, metrics.projectColumns === expectedColumns, metrics.projectColumns);
      }
      if (route.path === "/") {
        assert(
          `${width}px homepage recommendations`,
          metrics.homeRecommendationCount === 3,
          metrics.homeRecommendationCount,
        );
        assert(`${width}px homepage recommended badges`, metrics.recommendationCount === 3, metrics.recommendationCount);
        assert(`${width}px homepage project themes`, metrics.themeCount === 3, metrics.themeCount);
        assert(`${width}px homepage recommendation content`, metrics.targetPresent);
        assert(`${width}px recruiter brief`, metrics.briefPresent);
        assert(`${width}px recruiter stats`, metrics.briefStats === 4, metrics.briefStats);
        assert(`${width}px recruiter focus`, metrics.briefFocus === 3, metrics.briefFocus);
        assert(`${width}px resume link`, metrics.resumeLinkPresent);
        assert(
          `${width}px homepage sections fit viewport`,
          metrics.homeSectionHeights.every((height) => height > 0 && height <= metrics.innerHeight + 1),
          metrics.homeSectionHeights,
        );
      }
      if (route.sections) {
        assert(`${width}px profile sections`, metrics.sectionCount === 2, metrics.sectionCount);
        assert(`${width}px about columns`, metrics.aboutColumns === (width <= 1100 ? 1 : 2), metrics.aboutColumns);
        assert(
          `${width}px capability columns`,
          metrics.capabilityColumns === (width <= 720 ? 1 : width <= 1100 ? 2 : 3),
          metrics.capabilityColumns,
        );
      }
      if (route.path === "/contact") {
        assert(`${width}px contact methods`, metrics.visibleContactLines === 3, metrics.visibleContactLines);
      }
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
      await page.goto(baseUrl, { waitUntil: "networkidle" });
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
      await page.mouse.click(20, 200);
      await page.waitForTimeout(100);
      assert(
        "390px menu closes when clicking outside",
        (await toggle.getAttribute("aria-expanded")) === "false",
      );

      await toggle.click();
      await page.locator('#site-navigation a[href="/profile"]').click();
      await page.waitForTimeout(200);
      assert(
        "390px menu routes and closes",
        (await toggle.getAttribute("aria-expanded")) === "false" &&
          (await page.evaluate(() => window.location.pathname)) === "/profile",
      );
    }

    await page.close();
  }

  const desktop = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  const runtimeErrors = [];
  desktop.on("pageerror", (error) => runtimeErrors.push(error.message));
  desktop.on("console", (message) => {
    if (message.type() === "error") runtimeErrors.push(message.text());
  });

  const pdfResponse = await desktop.request.head(`${baseUrl}/assets/2026-portfolio.pdf`);
  assert("portfolio PDF available", pdfResponse.ok(), String(pdfResponse.status()));
  const resumeResponse = await desktop.request.head(
    `${baseUrl}/assets/zhang-haoxin-resume.pdf`,
  );
  assert("resume PDF available", resumeResponse.ok(), String(resumeResponse.status()));
  for (let part = 1; part <= 7; part++) {
    const partNumber = String(part).padStart(2, "0");
    const yeshanpoPdfPartResponse = await desktop.request.head(
      `${baseUrl}/assets/yeshanpo-vi-guidelines/part-${partNumber}.bin`,
    );
    assert(
      `yeshanpo VI guide PDF part ${partNumber} available`,
      yeshanpoPdfPartResponse.ok(),
      String(yeshanpoPdfPartResponse.status()),
    );
  }

  await desktop.goto(`${baseUrl}/works/yeshanpo`, { waitUntil: "networkidle" });
  await desktop.waitForTimeout(350);
  assert("project detail direct route", await desktop.locator(".project-detail-page").isVisible());
  assert(
    "project detail active navigation",
    (await desktop.locator('#site-navigation a[href="/works"]').getAttribute("aria-current")) ===
      "page",
  );
  assert(
    "project detail body theme",
    await desktop.evaluate(() => document.body.classList.contains("is-project-detail")),
  );
  assert(
    "project detail back control",
    await desktop.locator(".project-detail-back").isVisible(),
  );
  assert(
    "project detail complete carousel sequence",
    (await desktop.locator(".project-carousel-thumbnails button").count()) === 46,
  );
  const firstDocumentPage = await desktop.locator(".project-carousel-slide img").evaluate(
    (image) => {
      const rect = image.getBoundingClientRect();
      return {
        objectFit: getComputedStyle(image).objectFit,
        loaded: image.naturalWidth > 0,
        renderedHeight: rect.height,
      };
    },
  );
  assert(
    "project detail pages preserve full aspect ratio",
    firstDocumentPage.objectFit === "contain" &&
      firstDocumentPage.loaded &&
      firstDocumentPage.renderedHeight > 0,
    firstDocumentPage,
  );
  assert(
    "project detail project pager",
    (await desktop.locator(".project-pager a").count()) === 2,
  );

  await desktop.keyboard.press("ArrowRight");
  await desktop.waitForTimeout(260);
  assert(
    "project detail arrow navigation",
    (await desktop
      .locator(".project-carousel-controls > span")
      .textContent())?.includes("02"),
  );

  await desktop.locator(".project-detail-back").click();
  await desktop.waitForTimeout(200);
  assert(
    "project detail returns to works",
    (await desktop.evaluate(() => window.location.pathname)) === "/works",
  );

  await desktop.goto(`${baseUrl}/works/yandundun`, { waitUntil: "networkidle" });
  await desktop.waitForTimeout(320);
  assert(
    "yandundun complete board and process sequence",
    (await desktop.locator(".project-carousel-thumbnails button").count()) === 37,
  );
  assert(
    "yandundun boards come first",
    (await desktop.locator(".project-carousel-slide img").getAttribute("src"))
      ?.includes("/yandundun-boards/page-01.webp"),
  );
  await desktop.locator(".project-carousel-thumbnails button").nth(3).click();
  await desktop.waitForTimeout(180);
  assert(
    "yandundun process follows boards",
    (await desktop.locator(".project-carousel-slide").getAttribute("class"))
      ?.includes("is-process") &&
      (await desktop.locator(".project-carousel-slide img").getAttribute("src"))
        ?.includes("/yandundun-process/page-01.webp"),
  );

  await desktop.goto(`${baseUrl}/works/pasture`, { waitUntil: "networkidle" });
  await desktop.waitForTimeout(320);
  assert(
    "pasture complete portfolio sequence",
    (await desktop.locator(".project-carousel-thumbnails button").count()) === 8,
  );
  assert(
    "pasture uses portfolio cover",
    (await desktop.locator(".project-carousel-slide img").getAttribute("src"))
      ?.includes("/muyuan-pages/page-01.webp"),
  );

  await desktop.goto(`${baseUrl}/works/not-a-project`, { waitUntil: "networkidle" });
  await desktop.waitForTimeout(200);
  assert(
    "unknown project slug redirects to works",
    (await desktop.evaluate(() => window.location.pathname)) === "/works",
  );

  for (const legacy of [
    { source: "/#home", path: "/", hash: "" },
    { source: "/#about", path: "/profile", hash: "#about" },
    { source: "/#projects", path: "/works", hash: "" },
    { source: "/#capabilities", path: "/profile", hash: "#capabilities" },
    { source: "/#contact", path: "/contact", hash: "" },
    { source: "/#project-yeshanpo", path: "/works/yeshanpo", hash: "" },
  ]) {
    await desktop.goto(`${baseUrl}${legacy.source}`, { waitUntil: "networkidle" });
    await desktop.waitForTimeout(250);
    const location = await desktop.evaluate(() => ({
      path: window.location.pathname,
      hash: window.location.hash,
    }));
    assert(
      `legacy redirect ${legacy.source}`,
      location.path === legacy.path && location.hash === legacy.hash,
      location,
    );
  }

  assert("runtime errors after route checks", runtimeErrors.length === 0, runtimeErrors.join(" | "));
  await desktop.close();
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
