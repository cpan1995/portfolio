import './ExperienceModalContent.css';
import type { TimelineEntry } from '../data/experienceHistory';

interface HighlightListProps {
  highlights?: string[];
}

function HighlightList({ highlights }: HighlightListProps) {
  if (!highlights?.length) return null;

  return (
    <ul className="experience-modal__highlights">
      {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
    </ul>
  );
}

interface ExperienceModalContentProps {
  entry: TimelineEntry | null;
}

export default function ExperienceModalContent({ entry }: ExperienceModalContentProps) {
  if (!entry) return null;

  const { details, type } = entry;
  const {
    context,
    highlights,
    projects,
    resumeDates = entry.dates,
    resumeLocation = entry.location,
    resumeOrganization = entry.organization,
    resumeTitle = entry.title,
    sourceLabel = type === 'education' ? 'Education' : 'Experience',
    tech,
  } = details;

  return (
    <article className="experience-modal">
      <header className="experience-modal__header">
        <p className="experience-modal__eyebrow">{sourceLabel}</p>
        <h1>{resumeTitle}</h1>
        <p className="experience-modal__organization">{resumeOrganization}</p>
        <div className="experience-modal__meta">
          <span>{resumeDates}</span>
          {resumeLocation && <span>{resumeLocation}</span>}
        </div>
      </header>

      {context && <p className="experience-modal__context">{context}</p>}

      {tech && (
        <section className="experience-modal__section" aria-labelledby="experience-tech-title">
          <h2 id="experience-tech-title">Technical stack</h2>
          <p className="experience-modal__tech">{tech}</p>
        </section>
      )}

      <HighlightList highlights={highlights} />

      {projects?.map((project, index) => (
        <section className="experience-modal__section experience-modal__project" key={project.name}>
          <p className="experience-modal__project-index">Project {String(index + 1).padStart(2, '0')}</p>
          <h2>{project.name}</h2>
          {project.tech && <p className="experience-modal__tech">{project.tech}</p>}
          <HighlightList highlights={project.highlights} />
        </section>
      ))}

      {!tech && !highlights?.length && !projects?.length && (
        <p className="experience-modal__record-note">
          This is the complete detail currently listed for this entry in the resume.
        </p>
      )}
    </article>
  );
}
