import { useEffect, useRef, useState } from "react";
import { projects } from "./data/projects";

const publicAsset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const experiences = [
  {
    time: "2026.07—09",
    company: "广州舜鹏方贸易有限公司",
    role: "电商平面设计师",
    detail: "AI 场景图 / 商品详情页 / 移动端视觉",
  },
  {
    time: "2026.05—07",
    company: "徐州晶睿文化传媒有限公司",
    role: "平面设计师",
    detail: "品牌活动 / 线下物料 / 3D 非遗模型",
  },
  {
    time: "2025.11—至今",
    company: "马年文创 IP 设计实践",
    role: "项目负责人",
    detail: "IP 策略 / 衍生品 / 商业化落地",
  },
  {
    time: "2024.03—2025.06",
    company: "AIGC 文创设计工作坊",
    role: "核心成员",
    detail: "文物数字化 / 概念设计 / 联合展览",
  },
];

const capabilities = [
  {
    number: "01",
    title: "文创 IP 开发",
    enTitle: "Cultural IP",
    copy: "从文化母题提取、视觉符号构建到衍生品延展，让传统不只被看见，也能被带走。",
    tags: ["叙事策略", "符号系统", "衍生开发"],
    shape: "orb",
  },
  {
    number: "02",
    title: "品牌视觉系统",
    enTitle: "Brand System",
    copy: "以清晰的视觉语法统一线上传播与线下触达，形成可持续扩展的品牌资产。",
    tags: ["视觉识别", "版式系统", "艺术指导"],
    shape: "rings",
  },
  {
    number: "03",
    title: "AIGC 工作流",
    enTitle: "Generative Craft",
    copy: "把 GPT、Midjourney、Gemini 与 Adobe 工具编入设计流程，提高创意探索与交付效率。",
    tags: ["概念生成", "场景构建", "效率协作"],
    shape: "wave",
  },
  {
    number: "04",
    title: "三维与手作",
    enTitle: "3D & Making",
    copy: "融合 Blender、C4D 与 3D 打印，建立从数字模型到真实物件的完整制造路径。",
    tags: ["3D 建模", "增材制造", "材料实验"],
    shape: "cube",
  },
  {
    number: "05",
    title: "电商视觉",
    enTitle: "Commerce",
    copy: "用卖点信息、视觉节奏与终端规格共同服务转化，兼顾浏览体验和商业结果。",
    tags: ["详情页", "场景图", "移动适配"],
    shape: "grid",
  },
  {
    number: "06",
    title: "活动与物料",
    enTitle: "Live & Print",
    copy: "熟悉印刷规范、喷绘制作和现场执行，可独立衔接方案、打样与最终落地。",
    tags: ["活动视觉", "印刷工艺", "现场执行"],
    shape: "cross",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}

function Cursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    const cursor = cursorRef.current;
    const move = (event) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    const over = (event) => {
      cursor.classList.toggle(
        "is-active",
        Boolean(event.target.closest("a, button, .project-card, .capability-card")),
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

function Loader({ done }) {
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

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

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

    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="wordmark" href="#home" aria-label="返回首页">
        <span>ZHX</span>
        <i />
      </a>
      <nav
        id="site-navigation"
        className={menuOpen ? "is-open" : ""}
        aria-label="主导航"
      >
        <a href="#about" onClick={closeMenu}>关于</a>
        <a href="#projects" onClick={closeMenu}>作品</a>
        <a href="#capabilities" onClick={closeMenu}>能力</a>
        <a href="#contact" onClick={closeMenu}>联系</a>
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

function Hero() {
  return (
    <section className="hero" id="home">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        poster={publicAsset("assets/hero-poster.svg")}
        aria-hidden="true"
      >
        <source src={publicAsset("assets/hero-loop.webm")} type="video/webm" />
      </video>
      <div className="hero-fallback" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-shade" />

      <div className="hero-meta">
        <p>
          VISUAL BRAND DESIGNER
          <br />
          BASED IN CHINA
        </p>
        <p className="hero-meta-center">
          PORTFOLIO
          <br />
          VOL. 01 / 2026
        </p>
        <p className="hero-meta-right">
          文创 IP × 品牌视觉
          <br />
          数字体验 × 实体落地
        </p>
      </div>

      <div className="hero-title" aria-label="Culture made visible">
        <p className="hero-kicker">
          <span>张皓欣</span>
          <span>视觉品牌设计师</span>
        </p>
        <h1>
          <span>CULTURE,</span>
          <span className="hero-title-indent">
            MADE <i>VISIBLE.</i>
          </span>
        </h1>
      </div>

      <div className="hero-footer">
        <p>
          用当代视觉语言，重新讲述文化、
          <br />
          产品与人之间的关系。
        </p>
        <a href="#projects" className="hero-explore">
          <span>浏览精选作品</span>
          <i>
            <ArrowIcon />
          </i>
        </a>
        <p className="hero-scroll">
          SCROLL TO DISCOVER
          <span />
        </p>
        <p className="hero-index">© 2026 / ZHANG HAOXIN</p>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "BRAND IDENTITY",
    "CULTURAL IP",
    "AIGC STORYTELLING",
    "SPATIAL EXPERIENCE",
    "VISUAL SYSTEMS",
  ];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`}>
            {item}
            <i>✳</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ index, eyebrow, title, note }) {
  return (
    <div className="section-heading reveal">
      <div className="section-heading-top">
        <span className="section-index">({index})</span>
        <span className="section-eyebrow">{eyebrow}</span>
        {note && <span className="section-note">{note}</span>}
      </div>
      <h2>{title}</h2>
    </div>
  );
}

function ContactLine({ label, value, href, copyText }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (event) => {
    if (!copyText) return;
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = href;
    }
  };

  return (
    <a
      className="contact-line"
      href={href}
      onClick={copyText ? handleCopy : undefined}
      aria-label={`${label}: ${value}${copyText ? "，点击复制" : ""}`}
    >
      <span>{label}</span>
      <strong>{copied ? "已复制到剪贴板" : value}</strong>
      <i>
        <ArrowIcon />
      </i>
    </a>
  );
}

function About() {
  return (
    <section className="about section-shell" id="about">
      <SectionHeading
        index="01"
        eyebrow="PROFILE / 个人经历"
        title={
          <>
            在文化、技术与日常之间，
            <br />
            寻找<span>可被感知的视觉秩序。</span>
          </>
        }
        note="XUZHOU · CHINA / GMT+8"
      />

      <div className="about-grid">
        <div className="portrait-wrap reveal">
          <div className="portrait-frame">
            <img src={publicAsset("assets/portrait.png")} alt="张皓欣个人肖像" />
            <span className="portrait-corner portrait-corner-tl" />
            <span className="portrait-corner portrait-corner-br" />
          </div>
          <div className="portrait-caption">
            <span>视觉品牌设计师</span>
            <span>视觉传达设计 / 2027</span>
          </div>
        </div>

        <div className="about-content reveal">
          <div className="about-copy">
            <p className="about-lead">
              我是张皓欣，一名关注文化内核与用户体验的视觉品牌设计师。
            </p>
            <p>
              拥有 4 年品牌与平面设计经验，专注于文创 IP
              开发、科技产品视觉适配及多终端物料落地。我擅长将传统文化元素转译为具有当代感的视觉语言，并在电商、品牌活动、三维内容与实体制造之间建立连贯体验。
            </p>
          </div>

          <div className="about-stats">
            <div>
              <strong>
                04<sup>+</sup>
              </strong>
              <span>年设计经验</span>
            </div>
            <div>
              <strong>
                10<sup>+</sup>
              </strong>
              <span>文创方案产出</span>
            </div>
            <div>
              <strong>
                03<sup>/10</sup>
              </strong>
              <span>优秀作品入选</span>
            </div>
            <div>
              <strong>
                05<sup>+</sup>
              </strong>
              <span>完整项目链路</span>
            </div>
          </div>

          <div className="contact-mini">
            <ContactLine
              label="PHONE"
              value="178 3526 2015"
              href="tel:17835262015"
              copyText="17835262015"
            />
            <ContactLine
              label="WECHAT"
              value="zhx141128zhx"
              href="#contact"
              copyText="zhx141128zhx"
            />
            <ContactLine
              label="EMAIL"
              value="743811403@qq.com"
              href="mailto:743811403@qq.com"
            />
          </div>
        </div>
      </div>

      <div className="experience-panel reveal">
        <div className="experience-head">
          <span>EXPERIENCE</span>
          <p>从策略、设计到制作，保持项目的完整闭环。</p>
        </div>
        <div className="experience-list">
          {experiences.map((item) => (
            <div className="experience-row" key={`${item.company}-${item.time}`}>
              <span className="experience-time">{item.time}</span>
              <div className="experience-main">
                <h3>{item.company}</h3>
                <p>{item.detail}</p>
              </div>
              <span className="experience-role">{item.role}</span>
              <span className="experience-arrow">
                <ArrowIcon />
              </span>
            </div>
          ))}
        </div>
        <div className="education-row">
          <span>EDUCATION</span>
          <p>中国矿业大学徐海学院</p>
          <p>视觉传达设计 · 本科</p>
          <p>2023—2027</p>
        </div>
      </div>
    </section>
  );
}

function ProjectArchiveCard({ project, onOpen }) {
  return (
    <article
      className={`project-archive-card project-card-${project.slug} reveal`}
      id={`project-${project.slug}`}
      style={{ "--project-accent": project.accent }}
    >
      <button
        type="button"
        className="project-archive-cover"
        onClick={() => onOpen(project, 0)}
        aria-label={`查看${project.title}项目详情`}
      >
        <img src={project.cover} alt={project.coverAlt} loading="lazy" />
        <span className="project-archive-index">PROJECT / {project.id}</span>
        <span className="project-archive-open">
          OPEN CASE
          <ArrowIcon />
        </span>
      </button>

      <div className="project-archive-copy">
        <div className="project-archive-meta">
          <span>{project.type}</span>
          <span>{project.year}</span>
        </div>
        <div className="project-archive-title">
          <p>{project.enTitle}</p>
          <h3>{project.title}</h3>
        </div>
        <p className="project-archive-subtitle">{project.subtitle}</p>
        <p className="project-archive-idea">{project.idea}</p>
        <button
          type="button"
          className="project-archive-detail"
          onClick={() => onOpen(project, 0)}
        >
          <span>查看项目详情</span>
          <i>
            <ArrowIcon />
          </i>
        </button>
      </div>
    </article>
  );
}

function ProjectLightbox({ active, onClose, onChange }) {
  const { project, index } = active;
  const image = project.gallery[index];
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") {
        onChange((index + 1) % project.gallery.length);
      }
      if (event.key === "ArrowLeft") {
        onChange((index - 1 + project.gallery.length) % project.gallery.length);
      }
      if (event.key === "Tab") {
        const focusable = Array.from(
          dialogRef.current?.querySelectorAll(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ) ?? [],
        ).filter((element) => element.getClientRects().length > 0);
        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, onChange, onClose, project.gallery.length]);

  return (
    <div
      ref={dialogRef}
      className="project-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title}项目详情`}
      aria-describedby="lightbox-project-summary"
      tabIndex={-1}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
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
          <p id="lightbox-project-summary">{project.summary}</p>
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
      </div>

      <div className="lightbox-stage">
        <button
          ref={closeButtonRef}
          className="lightbox-close"
          type="button"
          onClick={onClose}
          aria-label="关闭项目详情"
        >
          <span>关闭</span>
          <i>×</i>
        </button>
        <img src={image.src} alt={image.alt} />
        <div className="lightbox-controls">
          <button
            type="button"
            onClick={() =>
              onChange((index - 1 + project.gallery.length) % project.gallery.length)
            }
            aria-label="上一张作品"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => onChange((index + 1) % project.gallery.length)}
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
              onClick={() => onChange(itemIndex)}
              aria-label={`查看第 ${itemIndex + 1} 张作品`}
              aria-pressed={itemIndex === index}
            >
              <img src={item.src} alt="" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Projects({ onOpen }) {
  return (
    <section className="projects section-shell" id="projects">
      <SectionHeading
        index="02"
        eyebrow="PROJECT ARCHIVE / 作品归档"
        title={
          <>
            六个项目，
            <br />
            一页浏览<span>完整创作脉络。</span>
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
          <ProjectArchiveCard key={project.id} project={project} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

function CapabilityShape({ type }) {
  return (
    <div className={`capability-shape shape-${type}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

function Capabilities() {
  return (
    <section className="capabilities section-shell" id="capabilities">
      <SectionHeading
        index="03"
        eyebrow="CAPABILITIES / 个人优势"
        title={
          <>
            从第一笔灵感，
            <br />
            到最后一个<span>交付像素。</span>
          </>
        }
        note="STRATEGY → DESIGN → PRODUCTION"
      />

      <div className="capability-grid">
        {capabilities.map((item) => (
          <article
            className={`capability-card reveal ${item.number === "03" ? "is-featured" : ""}`}
            key={item.number}
          >
            <div className="capability-top">
              <span>{item.number}</span>
              <CapabilityShape type={item.shape} />
            </div>
            <div className="capability-copy">
              <p>{item.enTitle}</p>
              <h3>{item.title}</h3>
              <div className="capability-description">{item.copy}</div>
            </div>
            <div className="capability-tags">
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="tools-strip reveal">
        <span>TOOLKIT / 2026</span>
        <div>
          {["Photoshop", "Illustrator", "Blender", "C4D", "Gemini", "Midjourney", "剪映", "即梦"].map(
            (tool) => (
              <span key={tool}>{tool}</span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-ambient" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="contact-grid-lines" aria-hidden="true" />

      <div className="contact-top">
        <span>(04) / CONTACT</span>
        <p>OPEN FOR COLLABORATIONS / 2026—2027</p>
      </div>

      <div className="contact-main">
        <p className="contact-kicker">有一个值得被看见的故事？</p>
        <h2>
          LET&apos;S MAKE
          <br />
          IT <i>VISIBLE.</i>
        </h2>
        <a className="contact-cta" href="mailto:743811403@qq.com">
          <span>
            START A PROJECT
            <small>开始一次合作</small>
          </span>
          <i>
            <ArrowIcon />
          </i>
        </a>
      </div>

      <div className="contact-details">
        <div className="contact-detail-label">
          <span>联系方式</span>
          <p>欢迎项目合作、实习机会与创意交流。</p>
        </div>
        <ContactLine
          label="EMAIL"
          value="743811403@qq.com"
          href="mailto:743811403@qq.com"
        />
        <ContactLine
          label="PHONE"
          value="178 3526 2015"
          href="tel:17835262015"
          copyText="17835262015"
        />
        <ContactLine
          label="WECHAT"
          value="zhx141128zhx"
          href="#contact"
          copyText="zhx141128zhx"
        />
      </div>

      <footer className="contact-footer">
        <span>© 2026 ZHANG HAOXIN</span>
        <span>VISUAL BRAND DESIGNER</span>
        <span>DESIGNED WITH CLARITY & CURIOSITY</span>
        <a href="#home">
          BACK TO TOP
          <i>↑</i>
        </a>
      </footer>
    </section>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const openProject = (project, index = 0) => {
    setActiveProject({ project, index });
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1050);
    const progress = document.querySelector(".scroll-progress");
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${height > 0 ? window.scrollY / height : 0})`;
    };
    const observer = new IntersectionObserver(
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
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <Loader done={loaded} />
      <Cursor />
      <div className="scroll-progress" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Projects onOpen={openProject} />
        <Capabilities />
        <Contact />
      </main>
      {activeProject && (
        <ProjectLightbox
          active={activeProject}
          onClose={() => setActiveProject(null)}
          onChange={(index) =>
            setActiveProject((current) => (current ? { ...current, index } : current))
          }
        />
      )}
    </>
  );
}

export default App;
