/**
 * Per-service colour, one-line pitch and node status. Shared by the home
 * "What we build" studio and the Services page so both stay in step.
 */
export const serviceTheme = {
  'software-engineering': {
    line: 'Web apps and systems built around you.',
    status: 'deploying',
    color: 'var(--st-accent)',
  },
  'artificial-intelligence': {
    line: 'AI grounded in your own knowledge.',
    status: 'inferring',
    color: 'var(--st-violet)',
  },
  'intelligent-automation': {
    line: 'Workflows that run themselves.',
    status: 'running',
    color: 'var(--st-amber)',
  },
  'technology-consulting': {
    line: 'Clear advice. Practical roadmaps.',
    status: 'planning',
    color: 'var(--st-coral)',
  },
  'digital-transformation': {
    line: 'From paper and spreadsheets to digital.',
    status: 'migrating',
    color: 'var(--st-blue)',
  },
  'system-integration': {
    line: 'Every system, in sync.',
    status: 'syncing',
    color: 'var(--st-live)',
  },
}
