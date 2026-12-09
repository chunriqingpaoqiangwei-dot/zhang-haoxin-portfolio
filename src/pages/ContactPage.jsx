import { ArrowIcon } from "../components/Chrome";
import { ContactLine } from "../components/Shared";

export default function ContactPage() {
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
    </section>
  );
}
