import { useEffect, useState } from 'react';
import type { SideProject } from '../data/sideProjects';
import './ProjectModalContent.css';

interface ProjectModalContentProps {
  project: SideProject;
}

export default function ProjectModalContent({ project }: ProjectModalContentProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  return (
    <article className="project-modal">
      <header className="project-modal__header">
        <div className="project-modal__identity">
          <img src={project.logoSrc} alt="" width="64" height="64" />
          <p>{project.label}</p>
        </div>
        <h1>{project.name}</h1>
        <p className="project-modal__summary">{project.summary}</p>
        <div className="project-modal__meta">
          <span>{project.role}</span>
          <span>{project.status}</span>
          <a href={project.url} target="_blank" rel="noreferrer">
            Visit live site <span aria-hidden="true">↗</span>
          </a>
        </div>
        <ul className="project-modal__stack" aria-label="Project technologies">
          {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </header>

      <section className="project-modal__spotlight" aria-labelledby="leasing-ai-title">
        <div className="project-modal__spotlight-copy">
          <p className="project-modal__eyebrow">Feature spotlight · Leasing AI</p>
          <h2 id="leasing-ai-title">{project.leasingAi.title}</h2>
          <p>{project.leasingAi.summary}</p>
          <ul>
            {project.leasingAi.facts.map((fact) => <li key={fact}>{fact}</li>)}
          </ul>
        </div>

        <div className="project-modal__flow" aria-label="Leasing AI execution flow">
          <span>Landlord prompt</span>
          <i aria-hidden="true">→</i>
          <span>Bounded agent</span>
          <i aria-hidden="true">→</i>
          <span>Read-only tools</span>
          <i aria-hidden="true">→</i>
          <span>Proposal</span>
          <i aria-hidden="true">→</i>
          <span>Approve · apply · undo</span>
        </div>

        <div className="project-modal__ai-gallery">
          <figure>
            <img
              src={project.leasingAi.proposalImage}
              alt="Leasing AI proposing a reviewed lease update after a landlord asks to simplify a late-fee clause"
              width="1280"
              height="704"
              loading="eager"
            />
            <figcaption><span>01</span> Proposal remains pending until landlord approval</figcaption>
          </figure>
          <figure>
            <img
              src={project.leasingAi.undoImage}
              alt="Leasing AI showing a successfully applied lease update with an Undo action"
              width="1280"
              height="704"
              loading="eager"
            />
            <figcaption><span>02</span> Applied change returns an exact undo action</figcaption>
          </figure>
        </div>
      </section>

      <section className="project-modal__features" aria-labelledby="technical-highlights-title">
        <div className="project-modal__section-heading">
          <p className="project-modal__eyebrow">Under the hood</p>
          <h2 id="technical-highlights-title">Technically difficult by design.</h2>
        </div>
        <div className="project-modal__feature-grid">
          {project.features.map((feature) => (
            <article key={feature.number}>
              <span>{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.summary}</p>
              <ul>
                {feature.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="project-modal__media" aria-labelledby="project-media-title">
        <div className="project-modal__section-heading">
          <p className="project-modal__eyebrow">Product footage</p>
          <h2 id="project-media-title">The system in motion.</h2>
        </div>
        <div className="project-modal__media-grid">
          {project.videos.map((video) => (
            <figure className={`is-${video.orientation}`} key={video.src}>
              <video
                src={video.src}
                poster={video.poster}
                controls
                muted
                playsInline
                loop
                preload="metadata"
                autoPlay={Boolean(video.autoPlay && !prefersReducedMotion)}
              />
              <figcaption>
                <strong>{video.title}</strong>
                <span>{video.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </article>
  );
}
