import { Link } from "react-router-dom";
import { ArrowIcon } from "./Chrome";
import { recruiterFocus, recruiterStats } from "../data/recruiterBrief";
import { publicAsset } from "../lib/assets";

export default function RecruiterBrief() {
  return (
    <section className="recruiter-brief section-shell" id="brief">
      <div className="brief-header">
        <span>(01) / PROFILE BRIEF</span>
        <span>2027 GRADUATE / VISUAL COMMUNICATION</span>
      </div>

      <div className="brief-layout">
        <div className="brief-intro">
          <div className="brief-heading">
            <p className="brief-eyebrow">视觉传达设计 · 本科</p>
            <h2>
              <span>电商视觉 × 品牌落地</span>
              <span>× AIGC 文创</span>
            </h2>
          </div>
          <div className="brief-copy">
            <p className="brief-summary">
              视觉传达设计本科在读，具备电商平面设计与品牌活动实习经验。能够从产品卖点与信息层级出发，完成
              AI 场景、模特视觉与商品详情页，也能衔接海报、印刷物料和项目现场执行。
            </p>
            <div className="brief-actions">
              <Link to="/profile">
                查看完整经历
                <ArrowIcon />
              </Link>
              <a
                href={publicAsset("assets/zhang-haoxin-resume.pdf")}
                download="张皓欣-平面设计.pdf"
              >
                下载简历 PDF
              </a>
              <a href="mailto:743811403@qq.com">联系我</a>
            </div>
          </div>
        </div>

        <div className="brief-evidence">
          <div className="brief-stats">
            {recruiterStats.map((item) => (
              <div key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <div className="brief-focus">
            {recruiterFocus.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <small>{item.proof}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
