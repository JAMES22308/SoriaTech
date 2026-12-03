import { BrainCircuit, Cable, Code2, Compass, RefreshCcwDot, Workflow } from 'lucide-react'
import type { Service, ServiceSlug } from '@/types/content'

export const services: Service[] = [
  {
    slug: 'software-engineering',
    title: 'Custom Software Development',
    short: 'Custom software built around the way your business actually works.',
    summary:
      'We design and build dependable web applications, internal systems and integrations, engineered for clarity today and change tomorrow.',
    icon: Code2,
    offerings: [
      {
        title: 'Custom software development',
        description:
          'Purpose-built applications that fit your processes instead of forcing workarounds.',
      },
      {
        title: 'Web applications',
        description: 'Fast, accessible, secure web platforms for customers, partners and staff.',
      },
      {
        title: 'Internal business systems',
        description:
          'Operational tools that replace spreadsheets, email chains and manual tracking.',
      },
      {
        title: 'API integrations',
        description: 'Connect the systems you already use so information flows without re-keying.',
      },
      {
        title: 'System modernisation',
        description: 'Carefully move ageing software onto maintainable, supported foundations.',
      },
    ],
    outcomes: [
      'Software your team understands and wants to use',
      'Fewer manual steps between systems',
      'Code that is documented, tested and maintainable',
    ],
    approach: [
      'Map the real workflow before writing code',
      'Ship in small, reviewable increments',
      'Automated tests and clear documentation as standard',
    ],
  },
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence Solutions',
    short: 'Practical AI that works with your knowledge, under your control.',
    summary:
      'We design AI assistants, agents and knowledge systems that are useful, grounded in your information and governed by clear human oversight.',
    icon: BrainCircuit,
    offerings: [
      {
        title: 'Custom AI assistants',
        description:
          'Assistants that draft, summarise and answer questions using your own material.',
      },
      {
        title: 'AI agents',
        description: 'Supervised agents that carry out multi-step tasks with approval checkpoints.',
      },
      {
        title: 'Private AI infrastructure',
        description: 'Deployments designed around data residency, access control and auditability.',
      },
      {
        title: 'Knowledge management systems',
        description: 'Make policies, procedures and know-how searchable and answerable.',
      },
      {
        title: 'AI integration',
        description: 'Bring AI capabilities into the tools and workflows your team already uses.',
      },
    ],
    outcomes: [
      'Faster access to the information your team needs',
      'AI use that is documented, reviewable and safe',
      'Human approval where decisions matter',
    ],
    approach: [
      'Start with a clear, measurable use case',
      'Privacy and data handling designed in from day one',
      'Evaluate outputs before rollout, then monitor',
    ],
  },
  {
    slug: 'intelligent-automation',
    title: 'Intelligent Business Automation',
    short: 'Remove repetitive work so people can focus on what matters.',
    summary:
      'We automate document handling, data entry and administrative workflows, combining reliable rules with AI where judgement is needed.',
    icon: Workflow,
    offerings: [
      {
        title: 'Document automation',
        description: 'Generate, populate and route documents from structured information.',
      },
      {
        title: 'Workflow automation',
        description: 'Turn multi-step manual processes into dependable, monitored workflows.',
      },
      {
        title: 'Data extraction and processing',
        description: 'Pull structured data from emails, PDFs and forms, with validation built in.',
      },
      {
        title: 'Administrative automation',
        description: 'Scheduling, reminders, follow-ups and reporting handled automatically.',
      },
      {
        title: 'Business process optimisation',
        description: 'Simplify the process first, then automate what remains.',
      },
    ],
    outcomes: [
      'Less time spent re-keying and chasing information',
      'Consistent processes with fewer errors',
      'Clear visibility of what happened and when',
    ],
    approach: [
      'Measure the current process before changing it',
      'Keep people in the loop for exceptions',
      'Logging and alerts so nothing fails silently',
    ],
  },
  {
    slug: 'technology-consulting',
    title: 'Technology Consulting',
    short: 'Clear, independent advice for confident technology decisions.',
    summary:
      'We help you decide what to build, buy or automate, and how to adopt AI responsibly, with honest guidance and a practical roadmap.',
    icon: Compass,
    offerings: [
      {
        title: 'Technology strategy',
        description: 'Align technology investment with business goals and constraints.',
      },
      {
        title: 'AI readiness assessments',
        description: 'Understand where AI can help, what data you need and what the risks are.',
      },
      {
        title: 'System architecture',
        description: 'Design systems that are secure, scalable and sensible to maintain.',
      },
      {
        title: 'Vendor and platform selection',
        description: 'Independent comparison of options against your real requirements.',
      },
      {
        title: 'Implementation and technical support',
        description: 'Hands-on help delivering the plan, and support once it is live.',
      },
    ],
    outcomes: [
      'A prioritised roadmap you can act on',
      'Clear understanding of costs, risks and trade-offs',
      'Independent advice without vendor lock-in',
    ],
    approach: [
      'Listen first, recommend second',
      'Plain-English explanations, no jargon',
      'Recommendations sized to your budget and team',
    ],
  },
  {
    slug: 'digital-transformation',
    title: 'Digital Transformation',
    short: 'Move from manual, paper and spreadsheet processes to connected digital ones.',
    summary:
      'We plan and deliver practical, staged change: replacing manual processes with digital tools your people adopt, one well-sequenced step at a time.',
    icon: RefreshCcwDot,
    offerings: [
      {
        title: 'Process discovery',
        description: 'Map how work really happens today, including the workarounds.',
      },
      {
        title: 'Digital roadmaps',
        description: 'A staged plan that delivers value early and builds on each step.',
      },
      {
        title: 'Legacy replacement',
        description: 'Retire spreadsheets, paper forms and ageing tools without disruption.',
      },
      {
        title: 'Change and adoption support',
        description: 'Training, documentation and support so new tools are actually used.',
      },
      {
        title: 'Cloud migration',
        description: 'Move systems and data to secure, well-managed cloud services.',
      },
    ],
    outcomes: [
      'Processes that are faster, clearer and easier to manage',
      'Change your team understands and supports',
      'A foundation that is ready for automation and AI',
    ],
    approach: [
      'Start where the pain and payoff are greatest',
      'Deliver in stages, each one useful on its own',
      'Bring your people along from the start',
    ],
  },
  {
    slug: 'system-integration',
    title: 'System Integration',
    short: 'Connect the systems you rely on so information flows without re-keying.',
    summary:
      'We connect business applications, databases and services through reliable, monitored integrations, so every system has the right information at the right time.',
    icon: Cable,
    offerings: [
      {
        title: 'API integrations',
        description: 'Connect cloud applications through their published APIs.',
      },
      {
        title: 'Data synchronisation',
        description: 'Keep customers, orders and records consistent across systems.',
      },
      {
        title: 'Integration platforms',
        description: 'A central integration layer that is easier to monitor and extend.',
      },
      {
        title: 'Legacy system connectors',
        description: 'Bridge older systems that lack modern APIs, safely.',
      },
      {
        title: 'Monitoring and alerting',
        description: 'Know when a sync fails, why, and what was affected.',
      },
    ],
    outcomes: [
      'One source of truth instead of conflicting copies',
      'Less double entry and fewer data errors',
      'Integrations that are documented and observable',
    ],
    approach: [
      'Map data ownership before connecting anything',
      'Idempotent, retry-safe integration design',
      'Logging and alerts on every connection',
    ],
  },
]

export function getService(slug: string | undefined): Service | undefined {
  return services.find((s) => s.slug === slug)
}

export function serviceTitle(slug: ServiceSlug): string {
  return services.find((s) => s.slug === slug)?.title ?? slug
}
