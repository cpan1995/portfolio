import { skillGroups } from '../data/portfolio';

export default function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="about-statement reveal">
        <p className="eyebrow">03 / About</p>
        <h2 id="about-title">
          Engineer by trade.<br />Designer at heart.<br /><span>Teammate always.</span>
        </h2>
      </div>

      <div className="about-grid">
        <div className="portrait-card reveal" role="img" aria-label="Abstract portrait placeholder for Alex Morgan">
          <div className="portrait-shape">
            <span className="portrait-head" />
            <span className="portrait-body" />
          </div>
          <p>Replace with<br />your portrait</p>
        </div>
        <div className="about-copy reveal">
          <p className="lead">I care about the space between a good idea and a product people trust.</p>
          <p>
            Over the last 8 years, I’ve worked across the stack, partnering closely with design and product
            teams to ship software that is useful, resilient, and a pleasure to use.
          </p>
          <p>
            Away from the keyboard, you’ll find me cycling the long way home, collecting print magazines,
            or trying to perfect a bowl of ramen.
          </p>
        </div>
      </div>

      <div className="skills-grid reveal">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <p className="eyebrow">{group.title}</p>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
