import { useState } from "react";
import { ArrowIcon } from "./Chrome";

export function SectionHeading({ index, eyebrow, title, note }) {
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

export function ContactLine({ label, value, href, copyText }) {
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

export function CapabilityShape({ type }) {
  return (
    <div className={`capability-shape shape-${type}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}
