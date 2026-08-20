export default function Contact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <p className="eyebrow reveal">04 / Get in touch</p>
      <div className="contact-main reveal">
        <h2 id="contact-title">Have a problem<br />worth solving?</h2>
        <a className="contact-button" href="mailto:hello@chengpan.dev">
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="contact-footer reveal">
        <p>© {new Date().getFullYear()} Cheng Pan</p>
        <div className="social-links">
          <a href="https://www.linkedin.com" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="https://github.com" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a href="mailto:hello@chengpan.dev">Email <span aria-hidden="true">↗</span></a>
        </div>
        <a href="#top">Back to top ↑</a>
      </div>
    </section>
  );
}
