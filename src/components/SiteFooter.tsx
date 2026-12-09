import type { PortfolioCopy } from "../content/portfolio";

export function SiteFooter({ copy }: { copy: PortfolioCopy }) {
  return (
    <footer className="site-footer section-wrap">
      <a href="#top">{copy.footer.top}<span aria-hidden="true">↑</span></a>
      <span className="footer-year">© 2026</span>
    </footer>
  );
}
