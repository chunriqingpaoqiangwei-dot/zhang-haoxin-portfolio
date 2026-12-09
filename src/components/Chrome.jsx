import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}

export function Cursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    const cursor = cursorRef.current;
    const move = (event) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    const over = (event) => {
      const overSuperDot = Boolean(event.target.closest(".super-dot"));
      cursor.classList.toggle("is-concealed", overSuperDot);
      cursor.classList.toggle(
        "is-active",
        !overSuperDot &&
          Boolean(
            event.target.closest(
              "a, button, .project-archive-card, .project-card, .capability-card",
            ),
          ),
      );
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
    };
  }, []);

  return <div className="cursor" ref={cursorRef} aria-hidden="true" />;
}

export function Loader({ done }) {
  return (
    <div className={`loader ${done ? "is-done" : ""}`} aria-hidden={done}>
      <div className="loader-brand">
        <span>ZHX</span>
        <span className="loader-dot" />
      </div>
      <div className="loader-center">
        <span>PORTFOLIO</span>
        <span>2026</span>
      </div>
      <div className="loader-line">
        <span />
      </div>
    </div>
  );
}

const navClass = ({ isActive }) => (isActive ? "is-active" : undefined);

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const desktop = window.matchMedia("(min-width: 721px)");
    const closeOnDesktop = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const closeOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };

    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [location.key]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      ref={headerRef}
      className={`site-header ${scrolled ? "is-scrolled" : ""}`}
    >
      <Link className="wordmark" to="/" aria-label="返回首页" onClick={closeMenu}>
        <span>ZHX</span>
        <i />
      </Link>
      <nav
        id="site-navigation"
        className={menuOpen ? "is-open" : ""}
        aria-label="主导航"
      >
        <NavLink to="/" end className={navClass} onClick={closeMenu}>
          首页
        </NavLink>
        <NavLink to="/works" className={navClass} onClick={closeMenu}>
          作品
        </NavLink>
        <NavLink to="/profile" className={navClass} onClick={closeMenu}>
          个人信息
        </NavLink>
        <NavLink to="/contact" className={navClass} onClick={closeMenu}>
          联系
        </NavLink>
      </nav>
      <a className="header-contact" href="mailto:743811403@qq.com" onClick={closeMenu}>
        <span>开启合作</span>
        <ArrowIcon />
      </a>
      <button
        ref={menuButtonRef}
        className={`mobile-menu-toggle ${menuOpen ? "is-open" : ""}`}
        type="button"
        aria-label={menuOpen ? "关闭导航菜单" : "打开导航菜单"}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="mobile-menu-icon" aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
    </header>
  );
}

export function ScrollProgress({ resetKey }) {
  const progressRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const progress = progressRef.current;
      if (!progress) return;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${height > 0 ? window.scrollY / height : 0})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [resetKey]);

  return <div ref={progressRef} className="scroll-progress" aria-hidden="true" />;
}
