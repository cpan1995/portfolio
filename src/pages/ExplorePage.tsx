import { useState } from 'react';
import { Link } from 'react-router-dom';
import CrtModal from '../components/CrtModal';
import ExperienceModalContent from '../components/ExperienceModalContent';
import ExploreTimeline from '../components/ExploreTimeline';
import ProjectModalContent from '../components/ProjectModalContent';
import SideProjectMarker from '../components/SideProjectMarker';
import type { TimelineEntry } from '../data/experienceHistory';
import { estatesCheckProject } from '../data/sideProjects';
import type { SideProject } from '../data/sideProjects';

const spaceBackground = `${import.meta.env.BASE_URL}assets/hero/processed/space-background-2560x1440.png`;
const estatesCheckLogo = `${import.meta.env.BASE_URL}assets/brands/estatescheck-logo-mark.svg`;

export default function ExplorePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<TimelineEntry | null>(null);
  const [selectedProject, setSelectedProject] = useState<SideProject | null>(null);

  const openEntry = (entry: TimelineEntry) => {
    setSelectedProject(null);
    setSelectedEntry(entry);
    setIsModalOpen(true);
  };

  const openProject = (project: SideProject) => {
    setSelectedEntry(null);
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <main className="route-page route-page--explore" id="main" aria-label="Earth and moon from space">
      <div className="route-space-background" aria-hidden="true">
        <img src={spaceBackground} alt="" width="2560" height="1440" />
      </div>

      <section className="explore-experience-panel" aria-labelledby="explore-experience-title">
        <header className="explore-experience-panel__header">
          <span>01 /</span>
          <h1 id="explore-experience-title">Professional experience</h1>
        </header>

        <ExploreTimeline onSelect={openEntry} />
      </section>

      <Link className="explore-side-projects" to="/explore/side-projects">
        <span>02 /</span>
        <h2>Side projects</h2>
      </Link>

      <SideProjectMarker
        title="EstatesCheck"
        logoSrc={estatesCheckLogo}
        onSelect={() => openProject(estatesCheckProject)}
      />

      <CrtModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        ariaLabel={selectedProject
          ? `${selectedProject.name} project details`
          : selectedEntry
            ? `${selectedEntry.title} resume details`
            : 'Portfolio details'}
        content={selectedProject
          ? <ProjectModalContent project={selectedProject} />
          : <ExperienceModalContent entry={selectedEntry} />}
      />
    </main>
  );
}
