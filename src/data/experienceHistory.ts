export interface ResumeProject {
  name: string;
  tech?: string;
  highlights?: string[];
}

export interface ResumeDetails {
  sourceLabel: string;
  resumeTitle: string;
  resumeOrganization: string;
  resumeLocation?: string;
  resumeDates: string;
  context?: string;
  tech?: string;
  highlights?: string[];
  projects?: ResumeProject[];
}

export interface TimelineEntry {
  title: string;
  organization: string;
  location: string;
  dates: string;
  type?: 'work' | 'education';
  details: ResumeDetails;
}

const synergyResumeDetails: ResumeDetails = {
  sourceLabel: 'Current resume · Experience',
  resumeTitle: 'Senior Software Engineer',
  resumeOrganization: 'SynergyBIS · FEMA · USDA',
  resumeLocation: 'New York, NY',
  resumeDates: 'Sep 2022 — Present',
  context: 'The current resume presents the SynergyBIS work as one combined tenure from September 2022 to present.',
  projects: [
    {
      name: 'Community Information System Modernization',
      tech: 'Angular 18 · Java Spring Boot · PostgreSQL · Azure · Kubernetes · Docker · GitLab CI/CD · security scanning · Codex CLI · AI-assisted SDLC',
      highlights: [
        'Served as sole developer and technical owner across architecture, Spring Boot APIs, Angular interfaces, CI/CD, Azure deployments, documentation, QA/UAT support, and production troubleshooting.',
        'Led interface integration across 10 partner agencies, translating stakeholder requirements and legacy workflow behavior into modern data flows, API contracts, and Angular workflows.',
        'Modernized legacy SOAP-era business logic into a maintainable Java Spring Boot and Angular architecture.',
        'Supported Oracle-to-PostgreSQL modernization with Ora2Pg and built reporting, search, and cross-agency workflows.',
        'Automated GitLab CI/CD and environment readiness flows across build, test, deployment, Azure, Kubernetes, Docker, and release configuration.',
        'Reviewed security findings and dependency risks before release, then validated practical remediations.',
        'Used reviewed AI-assisted engineering workflows to extract legacy business rules and convert them into tested implementations.',
        'Deployed working prototypes to Azure and iterated with QA, UAT, clients, and government stakeholders.',
      ],
    },
    {
      name: 'Recovery and Resilience Resource Portal',
      tech: 'Angular · Java Spring Boot · MS SQL · Azure · Kubernetes · Docker',
      highlights: [
        'Migrated the RRP codebase from .NET to a Java Spring Boot and Angular architecture aligned with the CIS platform stack.',
        'Implemented guided search features with Angular, USWDS components, and Spring Boot APIs.',
        'Established Keycloak government OAuth authentication and backend security foundations.',
        'Contributed development and production support to stabilize an at-risk project and move it toward maintainable delivery.',
      ],
    },
  ],
};

export const workHistory: TimelineEntry[] = [
  {
    title: 'Software Engineer',
    organization: 'Synergy',
    location: 'New York City Metropolitan Area · Remote',
    dates: 'Feb 2023 — Present',
    details: synergyResumeDetails,
  },
  {
    title: 'Junior Software Developer',
    organization: 'Synergy',
    location: 'New York, United States',
    dates: 'Sep 2022 — Feb 2023',
    details: synergyResumeDetails,
  },
  {
    title: 'Frontend Developer',
    organization: 'mthree',
    location: 'New York City Metropolitan Area',
    dates: 'Nov 2021 — Feb 2022',
    details: {
      sourceLabel: 'Current resume · Experience',
      resumeTitle: 'Frontend Developer · Contract',
      resumeOrganization: 'JPMorgan Chase',
      resumeLocation: 'New York, NY',
      resumeDates: 'Nov 2021 — Feb 2022',
      tech: 'MongoDB · Express.js · React · Node.js · Apollo GraphQL',
      highlights: [
        'Supported frontend development for internal office workflows under the COBS team.',
        'Built and maintained React-based UI work backed by Node.js, Express, MongoDB, and Apollo GraphQL services.',
      ],
    },
  },
  {
    title: 'System Engineer',
    organization: 'Endeavor Streaming',
    location: 'Plainview, New York',
    dates: 'Nov 2018 — Jun 2021',
    details: {
      sourceLabel: 'Current resume · Experience',
      resumeTitle: 'System Engineer',
      resumeOrganization: 'Endeavor · NeuLion Streaming',
      resumeLocation: 'Plainview, NY',
      resumeDates: 'Nov 2018 — Jul 2020',
      highlights: [
        'Automated deployment pipelines with Ansible and Jenkins, reducing deployment time by half.',
        'Transitioned more than 100 Windows microservices to CentOS/Linux servers and configured their Docker containers.',
        'Provided QA and production support across operations and development teams.',
        'Troubleshot live API, Jenkins, frontend, and CMS server environments.',
        'Improved internal-service uptime with Jenkins logging, error handling, and email notifications.',
        'Configured Elasticsearch logging for QA using custom Filebeat filters.',
        'Automated repetitive work to accelerate ticket resolution.',
        'Documented more than 20 environment setups and software workflows.',
      ],
    },
  },
  {
    title: 'System Administrator',
    organization: 'Momofuku',
    location: '',
    dates: 'Jun 2017 — Nov 2018',
    details: {
      sourceLabel: 'Current resume · Experience',
      resumeTitle: 'Jr. Systems Administrator',
      resumeOrganization: 'Momofuku LLC',
      resumeLocation: 'New York, NY',
      resumeDates: 'Jul 2017 — Nov 2018',
    },
  },
];

export const educationHistory: TimelineEntry[] = [
  {
    title: 'M.S. in Computer Science',
    organization: 'Georgia Institute of Technology · OMSCS',
    location: '',
    dates: '2026 — Present',
    details: {
      sourceLabel: 'Current resume · Education',
      resumeTitle: 'M.S. Computer Science',
      resumeOrganization: 'Georgia Institute of Technology · OMSCS',
      resumeLocation: 'Online',
      resumeDates: '2026 — Present',
    },
  },
  {
    title: 'B.S. in Computer Information Systems Engineering',
    organization: 'Stony Brook University',
    location: '',
    dates: '2013 — 2017',
    details: {
      sourceLabel: 'Current resume · Education',
      resumeTitle: 'B.S. Computer Information Systems Engineering',
      resumeOrganization: 'Stony Brook University',
      resumeLocation: 'Stony Brook, NY',
      resumeDates: 'Graduated Jun 2017',
    },
  },
];
