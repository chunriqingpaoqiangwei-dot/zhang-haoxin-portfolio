import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Cursor,
  Loader,
  ScrollProgress,
  SiteHeader,
} from "./components/Chrome";
import { SiteFooter } from "./components/SiteFooter";

const legacyHashes = {
  "#home": "/",
  "#about": "/profile#about",
  "#experience": "/profile#experience",
  "#projects": "/works",
  "#capabilities": "/profile#capabilities",
  "#contact": "/contact",
};

function getLegacyTarget(hash) {
  if (legacyHashes[hash]) return legacyHashes[hash];
  if (!hash.startsWith("#project-")) return null;
  const slug = hash.slice("#project-".length);
  return slug ? `/works/${slug}` : null;
}

export default function RootLayout() {
  const [loaded, setLoaded] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1050);
    return () => window.clearTimeout(timer);
  }, []);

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
    let observer;
    const frame = window.requestAnimationFrame(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
      );

      document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [location.pathname]);

  return (
    <>
      <Loader done={loaded} />
      <Cursor />
      <ScrollProgress resetKey={location.pathname} />
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
