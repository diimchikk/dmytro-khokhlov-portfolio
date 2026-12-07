import type { PortfolioCopy } from "../content/portfolio";

export function AboutContact({ copy }: { copy: PortfolioCopy }) {
  return (
    <>
      <section className="about-section section-wrap" id="about" aria-labelledby="about-title">
        <div className="about-main">
          <p className="eyebrow"><span className="section-index">03 /</span>{copy.about.eyebrow}</p>
          <h2 id="about-title">{copy.about.title}</h2>
          <p className="about-body">{copy.about.body}</p>
        </div>
        <aside className="focus-panel" aria-labelledby="focus-title">
          <div className="focus-heading"><span className="section-index">TOOLKIT / 06</span><span className="signal-dot" /></div>
          <h3 id="focus-title">{copy.about.focus}</h3>
          <ul>{copy.about.focusItems.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ul>
        </aside>
      </section>
      <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
        <div className="contact-card">
          <div className="contact-copy">
            <p className="eyebrow"><span className="section-index">04 /</span>{copy.contact.eyebrow}</p>
            <h2 id="contact-title">{copy.contact.title}</h2>
            <p>{copy.contact.body}</p>
          </div>
          <div className="contact-links">
            <a className="button button-inverse" href="mailto:diimahohlovv@gmail.com">{copy.contact.email}<span aria-hidden="true">↗</span></a>
            <div className="social-links">
              <a href="https://github.com/diimchikk" target="_blank" rel="noreferrer">{copy.contact.github}<span aria-hidden="true">↗</span></a>
              <a href="https://www.linkedin.com/in/dmytro-khokhlov/" target="_blank" rel="noreferrer">{copy.contact.linkedin}<span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="contact-index" aria-hidden="true">DK<span> / 2026</span></div>
        </div>
      </section>
    </>
  );
}
