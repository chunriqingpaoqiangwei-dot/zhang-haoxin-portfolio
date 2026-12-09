import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ArrowIcon } from "../components/Chrome";
import ProjectArchiveCard from "../components/ProjectArchiveCard";
import { SectionHeading } from "../components/Shared";
import { projects } from "../data/projects";
import { publicAsset } from "../lib/assets";

const WORKS_SCROLL_KEY = "zhx-works-scroll";

function rememberWorksPosition() {
  window.sessionStorage.setItem(WORKS_SCROLL_KEY, String(window.scrollY));
}

export default function WorksPage() {
  const location = useLocation();

  useEffect(() => {
    if (!location.state?.restoreWorksScroll) return;
    const savedPosition = Number(window.sessionStorage.getItem(WORKS_SCROLL_KEY));
    if (!Number.isFinite(savedPosition)) return;
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: savedPosition, behavior: "instant" });
    });
  }, [location.state]);

  return (
    <section className="projects section-shell" id="projects">
      <SectionHeading
        index="02"
        eyebrow="PROJECT ARCHIVE / 作品归档"
        title={
          <>
            始于一次构思，
            <br />
            归于<span>完整视觉。</span>
          </>
        }
        note="06 PROJECTS / CLICK TO EXPLORE"
      />

      <div className="projects-intro reveal">
        <div>
          <p>
            所有项目统一归档。先浏览封面与核心内容，点击卡片进入项目详情和图集，避免长页面打断浏览节奏。
          </p>
          <span>06 PROJECTS / 2025—2026</span>
        </div>
        <a
          href={publicAsset("assets/2026-portfolio.pdf")}
          target="_blank"
          rel="noreferrer"
        >
          查看完整 43 页作品集
          <i>
            <ArrowIcon />
          </i>
        </a>
      </div>

      <div className="project-archive-grid">
        {projects.map((project) => (
          <ProjectArchiveCard
            key={project.id}
            project={project}
            onNavigate={rememberWorksPosition}
          />
        ))}
      </div>
    </section>
  );
}
