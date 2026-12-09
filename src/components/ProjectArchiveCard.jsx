import { Link } from "react-router-dom";
import { ArrowIcon } from "./Chrome";

function RecommendBadge() {
  return (
    <span className="project-recommend">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.3 2.8c.5 3-1 4.6-2.6 6.1-1.4 1.3-2.7 2.6-2.1 5.1.6 2.4 2.5 3.8 4.7 3.8 2.6 0 4.5-1.9 4.5-4.7 0-1.9-.8-3.5-2.3-5.1.1 2-1 3.2-2.4 3.3 1.3-3.4.7-6.2.2-8.5Z" />
        <path d="M7.7 14.2c-.9 1-1.4 2.2-1.4 3.6 0 3 2.4 5.2 5.8 5.2s5.8-2.3 5.8-5.4c0-1.1-.3-2.1-.8-3-.1 2.6-1.9 4.4-4.2 4.4-2.1 0-3.8-1.3-4.2-3.4-.1-.5-.4-.9-1-1.4Z" />
      </svg>
      <span>推荐</span>
    </span>
  );
}

export default function ProjectArchiveCard({
  project,
  onNavigate,
  idPrefix = "project",
}) {
  const linkState = onNavigate ? { fromWorks: true } : undefined;

  return (
    <article
      className={`project-archive-card project-card-${project.slug} reveal`}
      id={`${idPrefix}-${project.slug}`}
      style={{
        "--project-accent": project.accent,
        "--project-cover": `url("${project.cover}")`,
      }}
    >
      <Link
        to={`/works/${project.slug}`}
        state={linkState}
        className="project-card-link"
        onClick={onNavigate}
        aria-label={`查看${project.title}项目详情`}
      >
        <div className="project-archive-cover">
          <img src={project.cover} alt={project.coverAlt} loading="lazy" />
          <span className="project-archive-index">PROJECT / {project.id}</span>
          <span className="project-archive-open">
            OPEN CASE
            <ArrowIcon />
          </span>
          {project.recommended && <RecommendBadge />}
        </div>

        <div className="project-archive-copy">
          <div className="project-archive-meta">
            <span>{project.enTitle}</span>
            <span>{project.year}</span>
          </div>
          <div className="project-archive-title">
            <h3>{project.title}</h3>
          </div>
          <p className="project-archive-theme">
            <span>主题</span>
            <strong>{project.subtitle}</strong>
          </p>
          <span className="project-archive-detail">
            <span>{project.type}</span>
            <i>
              <ArrowIcon />
            </i>
          </span>
        </div>
      </Link>
    </article>
  );
}
