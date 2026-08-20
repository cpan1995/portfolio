import LedgerVisual from './projects/LedgerVisual';
import ProjectCard from './projects/ProjectCard';
import TempoVisual from './projects/TempoVisual';

export default function Work() {
  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="section-heading reveal">
        <p className="eyebrow">01 / Selected work</p>
        <h2 id="work-title">Useful things,<br />built well.</h2>
        <p className="section-intro">
          A few products where thoughtful engineering made the experience simpler.
        </p>
      </div>

      <div className="project-list">
        <ProjectCard
          number="01"
          tone="lime"
          type="Fintech · Product engineering"
          title="Ledger"
          description="A collaborative finance workspace that turns fragmented data into decisions teams can act on."
          tags={['React', 'TypeScript', 'Node.js']}
        >
          <LedgerVisual />
        </ProjectCard>
        <ProjectCard
          number="02"
          tone="blue"
          type="Healthtech · Platform"
          title="Tempo"
          description="A care coordination platform helping clinicians spend less time navigating software and more time with patients."
          tags={['Next.js', 'Postgres', 'GraphQL']}
        >
          <TempoVisual />
        </ProjectCard>
      </div>
    </section>
  );
}
