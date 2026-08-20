export interface ProjectFeature {
  number: string;
  title: string;
  summary: string;
  details: string[];
}

export interface ProjectVideo {
  title: string;
  caption: string;
  src: string;
  poster: string;
  orientation: 'landscape' | 'portrait';
  autoPlay?: boolean;
}

export interface SideProject {
  name: string;
  label: string;
  summary: string;
  role: string;
  status: string;
  url: string;
  logoSrc: string;
  stack: string[];
  leasingAi: {
    title: string;
    summary: string;
    facts: string[];
    proposalImage: string;
    undoImage: string;
  };
  features: ProjectFeature[];
  videos: ProjectVideo[];
}

const projectAsset = (name: string) => (
  `${import.meta.env.BASE_URL}assets/projects/estatescheck/${name}`
);

export const estatesCheckProject: SideProject = {
  name: 'EstatesCheck',
  label: 'Production SaaS · Property operations + applied AI',
  summary: 'A multi-role property operations platform for landlords, tenants, partners, and administrators—with compliance data, financial workflows, and controlled AI assistance built into the same system.',
  role: 'Founder · Full-stack and AI engineering',
  status: 'Active production build',
  url: 'https://estatescheck.com',
  logoSrc: `${import.meta.env.BASE_URL}assets/brands/estatescheck-logo-mark.svg`,
  stack: [
    'Angular 21',
    'TypeScript',
    'Java 17',
    'Spring Boot 3.5',
    'PostgreSQL',
    'Redis',
    'RabbitMQ',
    'Docker',
    'OpenAI',
    'Spring AI MCP',
  ],
  leasingAi: {
    title: 'Leasing AI that can propose—but cannot silently mutate.',
    summary: 'The assistant works against a landlord-owned lease draft, retrieves scoped context, flags legal-review concerns, and returns a complete proposal. Applying that proposal stays outside the model loop behind authenticated approval, optimistic version checks, a journaled receipt, and exact undo.',
    facts: [
      'Bounded model and tool-call budgets with deadline and no-progress detection',
      'Default-deny tool whitelist enforced before inference and again at execution',
      'Landlord-scoped conversation memory plus official-source legal research',
      'Human approval, rejection, conflict-safe application, and deterministic undo',
    ],
    proposalImage: projectAsset('leasing-ai-proposal.png'),
    undoImage: projectAsset('leasing-ai-undo.png'),
  },
  features: [
    {
      number: '01',
      title: 'Hybrid retrieval memory',
      summary: 'Long-term AI recall without introducing a separate vector database.',
      details: [
        'PostgreSQL stores bounded conversation chunks with property, draft, chat, occurrence, and expiry metadata.',
        'Retrieval combines ownership filters with lexical, vector, and recency ranking.',
        'Scheduled embedding workers use capped retries; Redis caches only hashed query embeddings for a short TTL.',
      ],
    },
    {
      number: '02',
      title: 'Reversible AI tool runtime',
      summary: 'One security boundary serves internal assistants and external MCP clients.',
      details: [
        'Verified identity, active role, feature grants, service whitelist, ownership, rate limits, and effect policy intersect on every call.',
        'Mutations persist deterministic before/after state, optimistic versions, checksums, and an exact undo command.',
        'Redis Stream audit events are batch-persisted to PostgreSQL and fail closed when durable audit is unavailable.',
      ],
    },
    {
      number: '03',
      title: 'Outbox-driven compliance sync',
      summary: 'Property changes synchronize with the separate fineAgg violations service without blocking user transactions.',
      details: [
        'Revisioned outbox rows, idempotency keys, expiring claims, and bounded retry backoff protect delivery.',
        'Versioned RabbitMQ completion events prevent stale provider runs from invalidating newer cache generations.',
        'The UI consumes typed, paginated, provider-normalized fine and violation records without reinterpreting legal status.',
      ],
    },
    {
      number: '04',
      title: 'Asynchronous receipt OCR',
      summary: 'A durable document-to-structured-data pipeline spanning storage, messaging, and an external worker.',
      details: [
        'A transactional outbox publishes persistent scan commands with publisher confirms and exponential retry.',
        'Idempotent completion handling preserves raw OCR text, confidence, geometry, normalized fields, and failure details.',
        'Delayed retries and dedicated dead-letter queues isolate malformed or exhausted jobs.',
      ],
    },
  ],
  videos: [
    {
      title: 'Platform overview',
      caption: 'Desktop product tour across the property operations workspace.',
      src: projectAsset('overview-desktop.mp4'),
      poster: projectAsset('overview-desktop-poster.png'),
      orientation: 'landscape',
      autoPlay: true,
    },
    {
      title: 'Mobile product cut',
      caption: 'The same system reframed for the mobile experience.',
      src: projectAsset('overview-mobile.mp4'),
      poster: projectAsset('overview-mobile-poster.png'),
      orientation: 'portrait',
    },
  ],
};
