export function SiteFooter() {
  return (
    <footer className="contact-footer site-footer section-shell">
      <span>© 2026 ZHANG HAOXIN</span>
      <span>VISUAL BRAND DESIGNER</span>
      <span>DESIGNED WITH CLARITY & CURIOSITY</span>
      <a
        href="#top"
        onClick={(event) => {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        BACK TO TOP
        <i>↑</i>
      </a>
    </footer>
  );
}
