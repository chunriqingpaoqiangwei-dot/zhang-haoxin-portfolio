import { useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const HIT_SIZE = 44;
const FOLLOW_EASE = 0.24;

const routeAnchors = {
  "/": [
    {
      anchorSelector: ".hero h1 i",
      label: "回到首页起点",
      hint: "回到起点",
      point: "hero-period",
      scrollSelector: "#home",
    },
    {
      anchorSelector: "#brief .brief-header",
      label: "回到招聘简章标题",
      hint: "回到本节",
      scrollSelector: "#brief",
    },
    {
      anchorSelector: "#recommended .section-index",
      label: "回到推荐作品标题",
      hint: "回到本节",
      scrollSelector: "#recommended",
    },
  ],
  "/works": [
    {
      anchorSelector: "#projects .section-index",
      label: "回到作品归档标题",
      hint: "回到本节",
      scrollSelector: "#projects",
    },
  ],
  "/profile": [
    {
      anchorSelector: "#about .section-index",
      label: "回到个人经历标题",
      hint: "回到本节",
      scrollSelector: "#about",
    },
    {
      anchorSelector: "#capabilities .section-index",
      label: "回到个人优势标题",
      hint: "回到本节",
      scrollSelector: "#capabilities",
    },
  ],
  "/contact": [
    {
      anchorSelector: ".contact-top",
      label: "回到联系标题",
      hint: "回到本节",
      scrollSelector: "#contact",
    },
  ],
};

function getAnchors(pathname) {
  if (pathname.startsWith("/works/")) {
    return [
      {
        anchorSelector: ".project-detail-title",
        label: "返回作品列表",
        hint: "返回作品",
        action: "works",
        xOffset: -18,
      },
    ];
  }

  return routeAnchors[pathname] ?? [];
}

function preferenceMatches(query) {
  return window.matchMedia(query).matches;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getStableRect(element) {
  const rect = element.getBoundingClientRect();
  let offsetX = 0;
  let offsetY = 0;

  for (let node = element; node && node !== document.documentElement; node = node.parentElement) {
    const transform = getComputedStyle(node).transform;
    if (transform === "none") continue;

    const matrix = new DOMMatrixReadOnly(transform);
    offsetX -= matrix.m41;
    offsetY -= matrix.m42;
  }

  return {
    left: rect.left + offsetX,
    right: rect.right + offsetX,
    top: rect.top + offsetY,
    bottom: rect.bottom + offsetY,
  };
}

function getAnchorPoint(anchor) {
  const rect = getStableRect(anchor.element);
  const viewportPadding = HIT_SIZE / 2;
  const safeTop = innerWidth <= 720 ? 72 : 88;

  if (anchor.config.point === "hero-period") {
    const fontSize = Number.parseFloat(getComputedStyle(anchor.element).fontSize);
    return {
      x: clamp(rect.right + fontSize * 0.045, viewportPadding, innerWidth - viewportPadding),
      y: clamp(
        rect.bottom - fontSize * 0.215,
        safeTop,
        innerHeight - viewportPadding,
      ),
    };
  }

  return {
    x: clamp(
      rect.left + (anchor.config.xOffset ?? 0),
      viewportPadding,
      innerWidth - viewportPadding,
    ),
    y: clamp(
      rect.top - 2,
      safeTop,
      innerHeight - viewportPadding,
    ),
  };
}

function setButtonPosition(button, x, y) {
  button.style.transform = `translate3d(${x - HIT_SIZE / 2}px, ${y - HIT_SIZE / 2}px, 0)`;
}

export default function SuperDot() {
  const buttonRef = useRef(null);
  const activeAnchorRef = useRef(null);
  const followFrameRef = useRef(0);
  const pulseTimerRef = useRef(0);
  const routeTimerRef = useRef(0);
  const [label, setLabel] = useState("回到本节");
  const [hint, setHint] = useState("回到本节");
  const location = useLocation();
  const navigate = useNavigate();

  const pulse = () => {
    const button = buttonRef.current;
    if (!button || preferenceMatches("(prefers-reduced-motion: reduce)")) return;

    window.clearTimeout(pulseTimerRef.current);
    button.classList.remove("is-pulsing");
    void button.offsetWidth;
    button.classList.add("is-pulsing");
    pulseTimerRef.current = window.setTimeout(() => {
      button.classList.remove("is-pulsing");
    }, 720);
  };

  useLayoutEffect(() => {
    const button = buttonRef.current;
    if (!button) return undefined;

    const configs = getAnchors(location.pathname);
    const anchors = configs
      .map((config) => ({
        config,
        element: document.querySelector(config.anchorSelector),
      }))
      .filter((anchor) => anchor.element);

    if (!anchors.length) {
      button.classList.remove("is-ready");
      button.classList.add("is-missing");
      return undefined;
    }

    button.classList.remove("is-missing", "is-booting");
    button.classList.add("is-routing");
    window.clearTimeout(routeTimerRef.current);
    routeTimerRef.current = window.setTimeout(() => {
      button.classList.remove("is-routing");
    }, 220);

    let targets = [];
    let activeIndex = -1;
    let current = null;
    let destination = { x: innerWidth / 2, y: innerHeight / 2 };
    let measureFrame = 0;
    let resizeObserver;
    let disposed = false;

    const stopFollowing = () => {
      if (followFrameRef.current) {
        window.cancelAnimationFrame(followFrameRef.current);
        followFrameRef.current = 0;
      }
    };

    const followTarget = () => {
      if (followFrameRef.current) return;

      const step = () => {
        followFrameRef.current = 0;
        if (!current) return;

        const dx = destination.x - current.x;
        const dy = destination.y - current.y;
        const distance = Math.hypot(dx, dy);

        if (distance < 0.25) {
          current = { ...destination };
          setButtonPosition(button, current.x, current.y);
          return;
        }

        current.x += dx * FOLLOW_EASE;
        current.y += dy * FOLLOW_EASE;
        setButtonPosition(button, current.x, current.y);
        followFrameRef.current = window.requestAnimationFrame(step);
      };

      followFrameRef.current = window.requestAnimationFrame(step);
    };

    const selectActiveIndex = () => {
      const trigger = innerHeight * 0.38;
      let selected = 0;

      targets.forEach((target, index) => {
        if (target.element.getBoundingClientRect().top <= trigger) {
          selected = index;
        }
      });

      return selected;
    };

    const update = ({ immediate = false } = {}) => {
      if (disposed) return;

      const selectedIndex = selectActiveIndex();
      const anchor = targets[selectedIndex];
      if (!anchor) return;

      const changed = selectedIndex !== activeIndex;
      activeIndex = selectedIndex;
      activeAnchorRef.current = anchor.config;
      destination = getAnchorPoint(anchor);
      button.dataset.hintPosition =
        destination.y < 126 ? "below" : "above";

      if (changed) {
        setLabel(anchor.config.label);
        setHint(anchor.config.hint);
        button.dataset.label = anchor.config.hint;
        document
          .querySelector(".hero")
          ?.classList.toggle(
            "is-super-dot-home",
            anchor.config.point === "hero-period",
          );

        document
          .querySelectorAll(".is-super-dot-anchor")
          .forEach((element) => element.classList.remove("is-super-dot-anchor"));
        anchor.element.classList.add("is-super-dot-anchor");

        if (current && !immediate) pulse();
      }

      if (
        immediate ||
        !current ||
        preferenceMatches("(prefers-reduced-motion: reduce)")
      ) {
        current = { ...destination };
        setButtonPosition(button, current.x, current.y);
      } else {
        followTarget();
      }

      if (!button.classList.contains("is-ready")) {
        window.requestAnimationFrame(() => button.classList.add("is-ready"));
      }
    };

    const measure = () => {
      if (disposed) return;
      measureFrame = 0;
      update();
    };

    const scheduleMeasure = () => {
      if (!measureFrame) measureFrame = window.requestAnimationFrame(measure);
    };

    targets = anchors;
    update({ immediate: true });

    resizeObserver = new ResizeObserver(scheduleMeasure);
    resizeObserver.observe(document.querySelector("main"));
    anchors.forEach((anchor) => resizeObserver.observe(anchor.element));

    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    document.addEventListener("scroll", scheduleMeasure, {
      capture: true,
      passive: true,
    });
    document.addEventListener("animationend", scheduleMeasure, true);
    document.addEventListener("transitionend", scheduleMeasure, true);
    window.addEventListener("resize", scheduleMeasure);
    window.addEventListener("orientationchange", scheduleMeasure);
    document.fonts?.ready.then(() => {
      if (!disposed) scheduleMeasure();
    });

    return () => {
      disposed = true;
      stopFollowing();
      resizeObserver?.disconnect();
      window.cancelAnimationFrame(measureFrame);
      window.removeEventListener("scroll", scheduleMeasure);
      document.removeEventListener("scroll", scheduleMeasure, true);
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("orientationchange", scheduleMeasure);
      document.removeEventListener("animationend", scheduleMeasure, true);
      document.removeEventListener("transitionend", scheduleMeasure, true);
      window.clearTimeout(routeTimerRef.current);
      button.classList.remove("is-routing", "is-pulsing");
      document
        .querySelector(".hero")
        ?.classList.remove("is-super-dot-home");
      document
        .querySelectorAll(".is-super-dot-anchor")
        .forEach((element) => element.classList.remove("is-super-dot-anchor"));
    };
  }, [location.pathname]);

  const handleClick = () => {
    const anchor = activeAnchorRef.current;
    if (!anchor) return;

    pulse();

    if (anchor.action === "works") {
      navigate("/works", { state: { restoreWorksScroll: true } });
      return;
    }

    const target = document.querySelector(anchor.scrollSelector);
    if (!target) return;

    const targetTop = target.getBoundingClientRect().top;
    if (targetTop >= -8 && targetTop <= 84) return;

    target.scrollIntoView({
      behavior: preferenceMatches("(prefers-reduced-motion: reduce)")
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  const handlePointerMove = (event) => {
    if (!preferenceMatches("(hover: hover) and (pointer: fine)")) return;
    if (preferenceMatches("(prefers-reduced-motion: reduce)")) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const pullX = clamp(event.clientX - (rect.left + rect.width / 2), -2, 2);
    const pullY = clamp(event.clientY - (rect.top + rect.height / 2), -2, 2);
    event.currentTarget.style.setProperty("--dot-pull-x", `${pullX}px`);
    event.currentTarget.style.setProperty("--dot-pull-y", `${pullY}px`);
  };

  const resetMagnet = (event) => {
    event.currentTarget.style.setProperty("--dot-pull-x", "0px");
    event.currentTarget.style.setProperty("--dot-pull-y", "0px");
  };

  return (
    <button
      ref={buttonRef}
      className="super-dot is-booting"
      type="button"
      aria-label={label}
      data-label={hint}
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetMagnet}
      onBlur={resetMagnet}
    >
      <span className="super-dot__body" aria-hidden="true">
        <span className="super-dot__halo" />
        <span className="super-dot__orbit" />
        <span className="super-dot__core" />
        <span className="super-dot__hint">{hint}</span>
      </span>
    </button>
  );
}
