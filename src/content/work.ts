import type { WorkItem } from '@/types/content'

/**
 * Our Work entries.
 *
 * Soria Tech is a new business, so everything below is a clearly labelled
 * capability demonstration or R&D concept, not client work. Do not add
 * verified results, client names or screenshots of client systems
 * unless the client has approved publication (set isClientWork: true).
 */
export const work: WorkItem[] = [
  {
    slug: 'document-intake-assistant',
    title: 'Document intake assistant',
    kind: 'AI prototype',
    status: 'In development',
    isClientWork: false,
    summary:
      'An AI-assisted pipeline that reads incoming documents, extracts key fields and prepares them for human review.',
    overview:
      'A demonstration of how incoming PDFs and emails can be classified, read and turned into structured, validated records, with a person approving every result before it reaches a business system.',
    challenge:
      'Many businesses receive the same kinds of documents every day and retype their contents by hand. It is slow, repetitive and error-prone.',
    solution:
      'Documents are ingested from a monitored inbox, classified, and key fields are extracted. Validation rules flag anything uncertain, and a reviewer approves or corrects each record in a simple interface.',
    architecture: [
      'Inbox or upload ingestion',
      'Document classification',
      'Field extraction with confidence scores',
      'Rule-based validation',
      'Human review queue',
      'Integration with the target system via API',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'Large language models', 'PostgreSQL'],
    process: [
      'Define document types and required fields',
      'Build extraction and validation',
      'Design the review interface',
      'Evaluate accuracy against sample documents',
    ],
    verifiedResults: [],
    screenshots: [],
  },
  {
    slug: 'private-knowledge-assistant',
    title: 'Private knowledge assistant',
    kind: 'AI prototype',
    status: 'Concept',
    isClientWork: false,
    summary:
      'A secure assistant that answers staff questions from approved internal documents, always citing its sources.',
    overview:
      'A concept for giving teams fast, reliable answers from policies, procedures and guides, without sending sensitive material to uncontrolled services.',
    challenge:
      'Knowledge is spread across shared drives and inboxes, and new staff depend on a few experienced colleagues for answers.',
    solution:
      'Approved documents are indexed with access controls. Answers are generated only from that material and include links to the source passages, so staff can verify them.',
    architecture: [
      'Document ingestion with access control',
      'Search index over approved sources',
      'Answer generation grounded in sources',
      'Citations and feedback capture',
      'Audit logging',
    ],
    technologies: ['TypeScript', 'Python', 'Vector search', 'Large language models'],
    process: [
      'Agree which sources are in scope',
      'Design permissions and retention',
      'Build retrieval and answer generation',
      'Test answers with real questions',
    ],
    verifiedResults: [],
    screenshots: [],
  },
  {
    slug: 'workflow-automation-engine',
    title: 'Workflow automation engine',
    kind: 'Automation demonstration',
    status: 'Concept',
    isClientWork: false,
    summary:
      'A lightweight engine for turning multi-step admin processes into monitored, auditable automated workflows.',
    overview:
      'A demonstration of how recurring administrative processes, such as onboarding, reminders and reporting, can run automatically with clear logs and human checkpoints.',
    challenge:
      'Routine processes rely on people remembering each step, which leads to delays and missed tasks.',
    solution:
      'Each process is defined as a series of steps with triggers, conditions and approvals. Every run is logged, and failures raise alerts rather than failing silently.',
    architecture: [
      'Event triggers (schedule, form, email, webhook)',
      'Step runner with retries',
      'Approval checkpoints',
      'Run history and alerting',
    ],
    technologies: ['TypeScript', 'Node.js', 'PostgreSQL', 'REST APIs'],
    process: [
      'Map the existing process',
      'Simplify before automating',
      'Implement steps and approvals',
      'Monitor runs and refine',
    ],
    verifiedResults: [],
    screenshots: [],
  },
  {
    slug: 'operations-dashboard',
    title: 'Operations dashboard',
    kind: 'Software demonstration',
    status: 'Concept',
    isClientWork: false,
    summary:
      'A custom operational platform concept that replaces scattered spreadsheets with one clear source of truth.',
    overview:
      'A demonstration of a purpose-built internal platform combining jobs, tasks and reporting in one secure, role-based web application.',
    challenge:
      'Operational information is kept in several spreadsheets, so nobody has a reliable, up-to-date view.',
    solution:
      'A single web application with role-based access, structured data and live reporting, integrated with the systems already in use.',
    architecture: [
      'React single-page application',
      'Typed API layer',
      'Relational database',
      'Role-based access control',
      'Integrations via API',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    process: [
      'Discovery workshops',
      'Data model design',
      'Iterative build',
      'Training and handover',
    ],
    verifiedResults: [],
    screenshots: [],
  },
]

export function getWork(slug: string | undefined): WorkItem | undefined {
  return work.find((w) => w.slug === slug)
}
