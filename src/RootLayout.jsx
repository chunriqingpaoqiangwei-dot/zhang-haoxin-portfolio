import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Cursor,
  Loader,
  ScrollProgress,
  SiteHeader,
} from "./components/Chrome";
import { SiteFooter } from "./components/SiteFooter";
import SuperDot from "./components/SuperDot";

const legacyHashes = {
  "#home": "/",
  "#about": "/profile#about",
  "#experience": "/profile#experience",
  "#projects": "/works",
  "#capabilities": "/profile#capabilities",
  "#contact": "/contact",
};

const motionSelectors = [
  ".brief-header",
  ".brief-intro",
  ".brief-stats",
  ".brief-focus article",
  ".contact-top",
  ".contact-kicker",
  ".contact-main h2",
  ".contact-cta",
  ".contact-detail-label",
  ".contact-details .contact-line",
  ".site-footer",
];

const staggerGroups = [
  {
    container: ".project-archive-grid",
    items: ".project-archive-card",
    step: 72,
  },
  {
    container: ".capability-grid",
    items: ".capability-card",
    step: 64,
  },
  {
    container: ".brief-focus",
    items: "article",
    step: 52,
  },
  {
    container: ".contact-details",
    items: ".contact-detail-label, .contact-line",
    step: 46,
  },
  {
    container: ".about-grid",
    items: ".reveal",
    step: 84,
  },
];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function markMotionTargets() {
  const targets = new Set(document.querySelectorAll(".reveal"));

  motionSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element) => {
      element.classList.add("reveal");
      targets.add(element);
    });
  });

  staggerGroups.forEach(({ container, items, step }) => {
    document.querySelectorAll(container).forEach((group) => {
      group.querySelectorAll(items).forEach((element, index) => {
        element.classList.add("reveal");
        element.style.setProperty("--motion-delay", `${index * step}ms`);
        targets.add(element);
      });
    });
  });

  return targets;
}

function prepareCounter(element) {
  const textNode = [...element.childNodes].find(
    (node) => node.nodeType === Node.TEXT_NODE && /\d/.test(node.nodeValue ?? ""),
  );
  if (!textNode) return null;

  const match = textNode.nodeValue.match(/^(\s*)(\d+)(.*)$/s);
  if (!match || match[2].length > 2) return null;

  const originalPrefix = match[1];
  const originalSuffix = match[3];
  const originalDigits = match[2];
  const target = Number(originalDigits);
  if (!Number.isFinite(target) || target < 1) return null;

  return {
    textNode,
    originalPrefix,
    originalSuffix,
    digits: originalDigits.length,
    target,
  };
}

function getLegacyTarget(hash) {
  if (legacyHashes[hash]) return legacyHashes[hash];
  if (!hash.startsWith("#project-")) return null;
  const slug = hash.slice("#project-".length);
  return slug ? `/works/${slug}` : null;
}

export default function RootLayout() {
  const [loaded, setLoaded] = useState(false);
  const routeAnimationRef = useRef(null);
  const previousPathRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1050);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    document.documentElement.classList.add("app-ready");
  }, [loaded]);

  useEffect(() => {
    if (location.pathname !== "/") return;
    const target = getLegacyTarget(location.hash);
    if (target) navigate(target, { replace: true });
  }, [location.hash, location.pathname, navigate]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (location.hash) {
        const target = document.getElementById(location.hash.slice(1));
        if (target) {
          target.scrollIntoView({ block: "start" });
          return;
        }
      }
      if (!location.state?.restoreWorksScroll) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.hash, location.pathname, location.state]);

  useEffect(() => {
    if (previousPathRef.current === null) {
      previousPathRef.current = location.pathname;
      return;
    }

    previousPathRef.current = location.pathname;
    if (prefersReducedMotion()) return;

    const main = document.querySelector("main");
    if (!main) return;

    routeAnimationRef.current?.cancel();
    main.style.willChange = "transform, opacity";
    const animation = main.animate(
      [
        { opacity: 0.86, transform: "translate3d(0, 10px, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ],
      {
        duration: 520,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    );
    routeAnimationRef.current = animation;
    animation.finished
      .catch(() => {})
      .finally(() => {
        if (routeAnimationRef.current === animation) {
          main.style.willChange = "";
          routeAnimationRef.current = null;
        }
      });
  }, [location.pathname]);

  useEffect(
    () => () => {
      routeAnimationRef.current?.cancel();
    },
    [],
  );

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const targets = markMotionTargets();
    const counters = [
      ...document.querySelectorAll(".brief-stats strong, .about-stats strong"),
    ]
      .map(prepareCounter)
      .filter(Boolean);
    const counterFrames = new Set();
    const settleTimers = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);

          const delay =
            Number.parseFloat(
              getComputedStyle(entry.target).getPropertyValue("--motion-delay"),
            ) || 0;
          const timer = window.setTimeout(() => {
            entry.target.style.setProperty("--motion-delay", "0ms");
            settleTimers.delete(timer);
          }, 900 + delay);
          settleTimers.add(timer);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    targets.forEach((element) => observer.observe(element));

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          counterObserver.unobserve(entry.target);

          const counter = counters.find(
            (item) => item.textNode.parentElement === entry.target,
          );
          if (!counter) return;

          const start = performance.now() + 80;
          const duration = 920;

          const tick = (now) => {
            const progress = Math.min(Math.max((now - start) / duration, 0), 1);
            const eased = 1 - (1 - progress) ** 3;
            const value = Math.round(counter.target * eased)
              .toString()
              .padStart(counter.digits, "0");

            counter.textNode.nodeValue =
              `${counter.originalPrefix}${value}${counter.originalSuffix}`;

            if (progress < 1) {
              const frame = window.requestAnimationFrame(tick);
              counterFrames.add(frame);
            }
          };

          counterFrames.add(window.requestAnimationFrame(tick));
        });
      },
      { threshold: 0.45, rootMargin: "0px 0px -8% 0px" },
    );

    counters.forEach((counter) => counterObserver.observe(counter.textNode.parentElement));

    return () => {
      observer.disconnect();
      counterObserver.disconnect();
      counterFrames.forEach((frame) => window.cancelAnimationFrame(frame));
      settleTimers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [location.pathname]);

  return (
    <>
      <Loader done={loaded} />
      <Cursor />
      <ScrollProgress resetKey={location.pathname} />
      <SiteHeader />
      <SuperDot />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
