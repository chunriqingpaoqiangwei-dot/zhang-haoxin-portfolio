import { Link } from "react-router-dom";
import { ArrowIcon } from "../components/Chrome";
import ProjectArchiveCard from "../components/ProjectArchiveCard";
import RecruiterBrief from "../components/RecruiterBrief";
import { SectionHeading } from "../components/Shared";
import { projects } from "../data/projects";
import { publicAsset } from "../lib/assets";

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
        <Link to="/works" className="hero-explore">
          <span>浏览精选作品</span>
          <i>
            <ArrowIcon />
          </i>
        </Link>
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

function RecommendedProjects() {
  const recommendedProjects = projects.filter((project) => project.recommended);

  return (
    <section className="home-recommended section-shell" id="recommended">
      <SectionHeading
        index="02"
        eyebrow="RECOMMENDED / 推荐作品"
        title={
          <>
            推荐<span>作品。</span>
          </>
        }
        note="SELECTED PROJECTS"
      />
      <div className="project-archive-grid">
        {recommendedProjects.map((project) => (
          <ProjectArchiveCard
            key={project.id}
            project={project}
            idPrefix="recommended"
          />
        ))}
      </div>
      <Link to="/works" className="recommended-all">
        查看全部作品
        <ArrowIcon />
      </Link>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <RecruiterBrief />
      <RecommendedProjects />
    </>
  );
}
