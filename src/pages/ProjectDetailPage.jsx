import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const previousProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  const closeProject = () =>
    navigate("/works", { state: { restoreWorksScroll: true } });

  useEffect(() => {
    document.body.classList.add("is-project-detail");
    return () => document.body.classList.remove("is-project-detail");
  }, []);

  useEffect(() => setIndex(0), [slug]);

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeProject();
      if (event.key === "ArrowRight") {
        setIndex((current) => (current + 1) % project.gallery.length);
      }
      if (event.key === "ArrowLeft") {
        setIndex(
          (current) => (current - 1 + project.gallery.length) % project.gallery.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project]);

  if (!project) return <Navigate to="/works" replace />;

  const image = project.gallery[index];

  return (
    <section
      className="project-detail-page project-lightbox"
      aria-label={`${project.title}项目详情`}
      aria-describedby="project-detail-summary"
      tabIndex={-1}
    >
      <div className="lightbox-info">
        <div className="lightbox-info-top">
          <span>CASE / {project.id}</span>
          <span>
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(project.gallery.length).padStart(2, "0")}
          </span>
        </div>
        <p className="sr-only" aria-live="polite">
          第 {index + 1} 张，共 {project.gallery.length} 张
        </p>
        <div className="lightbox-identity">
          <p>{project.enTitle}</p>
          <h3>{project.title}</h3>
          <span>{project.subtitle}</span>
          <div className="lightbox-project-meta">
            <span>{project.type}</span>
            <span>{project.year}</span>
          </div>
        </div>

        <div className="lightbox-project-detail">
          <span className="lightbox-label">PROJECT NOTE</span>
          <p id="project-detail-summary">{project.summary}</p>
          <dl>
            <div>
              <dt>ROLE</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>DELIVERABLES</dt>
              <dd>
                <ul>
                  {project.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lightbox-current">
          <span className="lightbox-label">CURRENT IMAGE</span>
          <p className="lightbox-caption">{image.alt}</p>
          <div className="lightbox-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        <nav className="project-pager" aria-label="项目切换">
          <Link
            to={`/works/${previousProject.slug}`}
            state={{ fromWorks: true }}
            aria-label={`上一个项目：${previousProject.title}`}
          >
            <small>上一项目</small>
            <strong>{previousProject.title}</strong>
          </Link>
          <Link
            to={`/works/${nextProject.slug}`}
            state={{ fromWorks: true }}
            aria-label={`下一个项目：${nextProject.title}`}
          >
            <small>下一项目</small>
            <strong>{nextProject.title}</strong>
          </Link>
        </nav>
      </div>

      <div className="lightbox-stage">
        <button
          className="lightbox-close"
          type="button"
          onClick={closeProject}
          aria-label="关闭项目详情"
        >
          <span>关闭</span>
          <i>×</i>
        </button>
        <img key={image.src} src={image.src} alt={image.alt} />
        <div className="lightbox-controls">
          <button
            type="button"
            onClick={() =>
              setIndex((current) => (current - 1 + project.gallery.length) % project.gallery.length)
            }
            aria-label="上一张作品"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() =>
              setIndex((current) => (current + 1) % project.gallery.length)
            }
            aria-label="下一张作品"
          >
            →
          </button>
        </div>
        <div className="lightbox-thumbnails">
          {project.gallery.map((item, itemIndex) => (
            <button
              type="button"
              key={item.src}
              className={itemIndex === index ? "is-active" : ""}
              onClick={() => setIndex(itemIndex)}
              aria-label={`查看第 ${itemIndex + 1} 张作品`}
              aria-pressed={itemIndex === index}
            >
              <img src={item.src} alt="" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
