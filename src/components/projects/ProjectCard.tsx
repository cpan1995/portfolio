import type { ReactNode } from 'react';

interface ProjectCardProps {
  number: string;
  tone: string;
  type: string;
  title: string;
  description: string;
  tags: string[];
  children: ReactNode;
}

export default function ProjectCard({
  number,
  tone,
  type,
  title,
  description,
  tags,
  children,
}: ProjectCardProps) {
  return (
    <article className={`project-card project-card--${tone} reveal`}>
      <div className="project-copy">
        <div className="project-number">{number}</div>
        <p className="project-type">{type}</p>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="tag-list" aria-label="Technologies">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <a className="text-link" href="#contact">
          View case study <span aria-hidden="true">↗</span>
        </a>
      </div>
      {children}
    </article>
  );
}
