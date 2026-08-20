import { experiences } from '../data/portfolio';

export default function Experience() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="section-heading reveal">
        <p className="eyebrow">02 / Experience</p>
        <h2 id="experience-title">Where I’ve<br />made an impact.</h2>
      </div>

      <div className="experience-list">
        {experiences.map((experience) => (
          <article className="experience-row reveal" key={experience.date}>
            <p className="experience-date">{experience.date}</p>
            <div>
              <h3>{experience.role}</h3>
              <p>{experience.company}</p>
            </div>
            <p className="experience-summary">{experience.summary}</p>
          </article>
        ))}
      </div>

      <a className="resume-link reveal" href="mailto:hello@chengpan.dev?subject=R%C3%A9sum%C3%A9%20request">
        <span>Request full résumé</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13M7 11l5 5 5-5M4 21h16" /></svg>
      </a>
    </section>
  );
}
