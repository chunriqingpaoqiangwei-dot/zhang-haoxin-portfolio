import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowIcon } from "../components/Chrome";
import { projects } from "../data/projects";

const AUTOPLAY_DURATION = 2000;

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [isCarouselVisible, setIsCarouselVisible] = useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [documentDownloadState, setDocumentDownloadState] = useState("idle");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const carouselRef = useRef(null);
  const thumbnailRefs = useRef([]);
  const touchStartRef = useRef(null);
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

  useEffect(() => {
    setActiveIndex(0);
    setDocumentDownloadState("idle");
  }, [slug]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPrefersReducedMotion(reducedMotion.matches);
    const syncVisibility = () =>
      setIsDocumentVisible(document.visibilityState === "visible");

    reducedMotion.addEventListener("change", syncPreference);
    document.addEventListener("visibilitychange", syncVisibility);
    syncVisibility();

    return () => {
      reducedMotion.removeEventListener("change", syncPreference);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsCarouselVisible(entry.isIntersecting),
      { threshold: 0.18 },
    );
    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    thumbnailRefs.current[activeIndex]?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeIndex]);

  useEffect(() => {
    if (!project) return;
    const nextItem = project.gallery[(activeIndex + 1) % project.gallery.length];
    const preload = new Image();
    preload.src = nextItem.src;
  }, [activeIndex, project]);

  useEffect(() => {
    if (!project) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeProject();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((current) =>
          Math.min(current + 1, project.gallery.length - 1),
        );
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((current) => Math.max(current - 1, 0));
      }

      if (!project.longDetail && event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((current) =>
          Math.min(current + 1, project.gallery.length - 1),
        );
      }

      if (!project.longDetail && event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((current) => Math.max(current - 1, 0));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project]);

  if (!project) return <Navigate to="/works" replace />;

  const currentItem = project.gallery[activeIndex];
  const pageNumber = activeIndex + 1;
  const isSplitCase = Boolean(project.longDetail);
  const autoplayDuration = project.autoplayDuration ?? AUTOPLAY_DURATION;
  const itemUnit = isSplitCase ? "张" : "页";
  const autoplayPaused =
    !isAutoPlaying ||
    isHoverPaused ||
    isFocusPaused ||
    !isCarouselVisible ||
    !isDocumentVisible ||
    prefersReducedMotion;

  const goToPage = (nextIndex) => {
    setActiveIndex(
      Math.max(0, Math.min(nextIndex, project.gallery.length - 1)),
    );
  };

  const onTouchStart = (event) => {
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event) => {
    const start = touchStartRef.current;
    if (!start) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    touchStartRef.current = null;

    if (Math.abs(deltaX) < 42 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    goToPage(activeIndex + (deltaX < 0 ? 1 : -1));
  };

  const downloadProjectDocument = async () => {
    if (
      !project.documentParts?.length ||
      documentDownloadState === "loading"
    ) {
      return;
    }

    setDocumentDownloadState("loading");
    try {
      const chunks = await Promise.all(
        project.documentParts.map(async (part) => {
          const response = await fetch(part);
          if (!response.ok) {
            throw new Error(`Document part failed: ${response.status}`);
          }
          return response.arrayBuffer();
        }),
      );
      const documentBlob = new Blob(chunks, { type: "application/pdf" });
      const documentUrl = URL.createObjectURL(documentBlob);
      const downloadLink = document.createElement("a");
      downloadLink.href = documentUrl;
      downloadLink.download = `${project.title}-${project.enTitle}.pdf`;
      document.body.append(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      window.setTimeout(() => URL.revokeObjectURL(documentUrl), 1000);
      setDocumentDownloadState("complete");
    } catch (error) {
      console.error(error);
      setDocumentDownloadState("error");
    }
  };

  return (
    <section
      className="project-detail-page project-detail-document"
      aria-label={`${project.title}项目详情`}
      aria-describedby="project-detail-summary"
      style={{ "--project-accent": project.accent }}
      tabIndex={-1}
    >
      <div className="project-detail-hero section-shell">
        <div className="project-detail-topbar">
          <button className="project-detail-back" type="button" onClick={closeProject}>
            <span aria-hidden="true">←</span>
            返回作品
          </button>
          <span>CASE / {project.id}</span>
          <span>
            {project.pageSummary ??
              `${String(project.gallery.length).padStart(2, "0")} PAGES`}{" "}
            / {project.year}
          </span>
        </div>

        <div className="project-detail-heading">
          <div className="project-detail-title">
            <p>{project.enTitle}</p>
            <h1>{project.title}</h1>
            <p>{project.subtitle}</p>
            <div className="project-detail-meta">
              <span>{project.type}</span>
              <span>{project.year}</span>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={carouselRef}
        className={`project-carousel section-shell ${
          isSplitCase ? "is-split-case" : ""
        }`}
      >
        {isSplitCase && (
          <aside
            className="project-longform"
            aria-labelledby="project-longform-title"
          >
            <div className="project-longform-header">
              <div>
                <span>{project.longDetail.eyebrow}</span>
                <strong id="project-longform-title">
                  {project.longDetail.title}
                </strong>
              </div>
              <small>{project.longDetail.note}</small>
            </div>
            <div
              className="project-longform-viewport"
              tabIndex={0}
              aria-label={`${project.longDetail.title}，可上下滚动浏览`}
            >
              <div className="project-longform-canvas">
                {project.longDetail.images.map((image, imageIndex) => (
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading={imageIndex === 0 ? "eager" : "lazy"}
                    decoding="async"
                    key={image.src}
                  />
                ))}
              </div>
            </div>
          </aside>
        )}

        <div
          className="project-carousel-main"
          role="region"
          aria-roledescription="carousel"
          aria-label={
            isSplitCase
              ? `${project.title}产品图集`
              : `${project.title}完整作品`
          }
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onFocusCapture={(event) => {
            if (event.target.matches(":focus-visible")) setIsFocusPaused(true);
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocusPaused(false);
            }
          }}
        >
          <div className="project-carousel-toolbar">
            <div>
              <span>
                {isSplitCase ? "GALLERY / 产品图集" : "FULL PROJECT / 完整作品"}
              </span>
              <strong>
                {currentItem.group ? `${currentItem.group} / ` : ""}
                {currentItem.alt}
              </strong>
            </div>
            <div className="project-carousel-controls">
              <span aria-live="polite">
                {String(pageNumber).padStart(2, "0")} /{" "}
                {String(project.gallery.length).padStart(2, "0")}
              </span>
              <button
                className="project-carousel-autoplay"
                type="button"
                onClick={() => setIsAutoPlaying((playing) => !playing)}
                aria-label={isAutoPlaying ? "暂停自动轮播" : "继续自动轮播"}
                aria-pressed={!isAutoPlaying}
                disabled={prefersReducedMotion}
              >
                {isAutoPlaying ? "Ⅱ" : "▶"}
              </button>
              <button
                type="button"
                onClick={() => goToPage(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label={`上一${itemUnit}`}
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => goToPage(activeIndex + 1)}
                disabled={activeIndex === project.gallery.length - 1}
                aria-label={`下一${itemUnit}`}
              >
                →
              </button>
            </div>
            {!prefersReducedMotion && isAutoPlaying && (
              <span
                className={`project-carousel-progress ${
                  autoplayPaused ? "is-paused" : ""
                }`}
                aria-hidden="true"
                key={`${activeIndex}-${autoplayDuration}`}
                style={{ "--carousel-duration": `${autoplayDuration}ms` }}
                onAnimationEnd={(event) => {
                  if (event.animationName !== "project-carousel-progress") {
                    return;
                  }
                  setActiveIndex(
                    (current) => (current + 1) % project.gallery.length,
                  );
                }}
              >
                <i />
              </span>
            )}
          </div>

          <div
            className="project-carousel-viewport"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <figure
              className={`project-carousel-slide ${
                currentItem.kind ? `is-${currentItem.kind}` : ""
              }`}
              key={currentItem.src}
            >
              <img
                src={currentItem.src}
                alt={currentItem.alt}
                width={currentItem.width}
                height={currentItem.height}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </figure>
          </div>

          <div
            className="project-carousel-thumbnails"
            aria-label={
              isSplitCase ? "产品图集缩略图" : "作品页面缩略图"
            }
          >
            {project.gallery.map((item, index) => (
              <button
                ref={(element) => {
                  thumbnailRefs.current[index] = element;
                }}
                className={index === activeIndex ? "is-active" : ""}
                type="button"
                key={`${project.slug}-${item.src}`}
                onClick={() => goToPage(index)}
                aria-label={`查看第 ${index + 1} ${itemUnit}`}
                aria-pressed={index === activeIndex}
              >
                <img
                  src={item.thumb ?? item.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>

          <div className="project-carousel-footer">
            <p>
              {isSplitCase
                ? "右侧图集自动轮播，悬停或键盘聚焦时暂停。"
                : "逐页浏览保持作品原始比例。"}
              <span>
                {isSplitCase
                  ? `左侧完整详情独立滚动 · ${project.gallery.length} 张产品图`
                  : `完整 VI 手册共 ${project.gallery.length} 页。`}
              </span>
            </p>
            {project.documentParts?.length ? (
              <button
                className="project-document-download"
                type="button"
                onClick={downloadProjectDocument}
                disabled={documentDownloadState === "loading"}
                aria-live="polite"
              >
                <span>
                  {documentDownloadState === "loading"
                    ? "正在合并完整 PDF"
                    : documentDownloadState === "error"
                      ? "下载失败 / 点击重试"
                      : "下载完整版 PDF"}
                  <small>{project.documentLabel}</small>
                </span>
                <i aria-hidden="true">
                  <ArrowIcon />
                </i>
              </button>
            ) : project.documentSource ? (
              <a
                className="project-document-download"
                href={project.documentSource}
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  查看完整版 PDF
                  <small>{project.documentLabel} / 新窗口打开</small>
                </span>
                <i>
                  <ArrowIcon />
                </i>
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <div className="project-detail-notes section-shell">
        <div className="project-detail-summary">
          <span className="project-detail-label">PROJECT NOTE</span>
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
          <div className="project-detail-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="project-detail-end section-shell">
        <div className="project-detail-end-title">
          <span>END OF PROJECT</span>
          <p>{project.title} / {project.enTitle}</p>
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
    </section>
  );
}
