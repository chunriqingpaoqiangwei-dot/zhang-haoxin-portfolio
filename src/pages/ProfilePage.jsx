import { Link } from "react-router-dom";
import { ArrowIcon } from "../components/Chrome";
import { CapabilityShape, SectionHeading } from "../components/Shared";
import { capabilities, experiences } from "../data/profile";
import { publicAsset } from "../lib/assets";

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
              我是张皓欣，一名关注商业表达与文化内核的视觉传达设计学生。
            </p>
            <p>
              具备电商平面设计与品牌活动双重实习经验。能够从产品卖点与信息层级出发，完成
              AI 场景、模特视觉和移动端商品详情页，也能衔接海报、印刷物料、三维内容与现场执行；并持续探索
              AIGC 与增材制造在文创 IP 中的实际应用。
            </p>
          </div>

          <div className="brief-actions profile-actions">
            <a
              href={publicAsset("assets/zhang-haoxin-resume.pdf")}
              download="张皓欣-平面设计.pdf"
            >
              下载简历 PDF
              <ArrowIcon />
            </a>
            <Link to="/contact">联系我</Link>
          </div>

          <div className="about-stats">
            <div>
              <strong>
                2027
              </strong>
              <span>视觉传达本科</span>
            </div>
            <div>
              <strong>
                02
              </strong>
              <span>段设计实习</span>
            </div>
            <div>
              <strong>
                10<sup>+</sup>
              </strong>
              <span>款文创方案</span>
            </div>
            <div>
              <strong>
                03
              </strong>
              <span>款优秀展示入选</span>
            </div>
          </div>
        </div>
      </div>

      <div className="experience-panel reveal" id="experience">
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

export default function ProfilePage() {
  return (
    <>
      <About />
      <Capabilities />
    </>
  );
}
