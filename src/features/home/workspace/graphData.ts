import {
  Blocks,
  Bot,
  Boxes,
  Cable,
  Database,
  FileText,
  Fingerprint,
  Globe,
  Inbox,
  Library,
  MonitorCheck,
  ShieldAlert,
  Sparkles,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

/** Design space of the hero graph, in px (scaled to fit at runtime). */
export const GRAPH_W = 860
export const GRAPH_H = 520

export type Tone = 'accent' | 'blue' | 'violet' | 'coral'
export type Status = 'Running' | 'Live' | 'Synced' | 'Ready' | 'Watching'

export interface GraphNode {
  id: string
  title: string
  icon: LucideIcon
  status: Status
  tone: Tone
  meta?: string
  x: number
  y: number
  primary?: boolean
  /** Service page this node relates to. */
  href: string
}

export interface GraphEdge {
  from: string
  to: string
  label: string
  tone: Tone
}

export interface GraphView {
  id: 'automation' | 'architecture'
  label: string
  nodes: GraphNode[]
  edges: GraphEdge[]
}

// Shared layout (positions mirror the reference composition).
const P = {
  top: { x: 565, y: 150 },
  leftUpper: { x: 220, y: 270 },
  leftLower: { x: 185, y: 405 },
  center: { x: 480, y: 315 },
  bottom: { x: 463, y: 455 },
  bottomRight: { x: 672, y: 462 },
  right: { x: 745, y: 312 },
}

export const views: GraphView[] = [
  {
    id: 'automation',
    label: 'Automation Flow',
    nodes: [
      {
        id: 'core',
        title: 'Intelligent Workflow',
        icon: Workflow,
        status: 'Running',
        tone: 'blue',
        meta: 'AI + rules',
        primary: true,
        href: '/services/intelligent-automation',
        ...P.center,
      },
      {
        id: 'assistant',
        title: 'AI Assistant',
        icon: Sparkles,
        status: 'Running',
        tone: 'violet',
        meta: 'drafts',
        href: '/services/artificial-intelligence',
        ...P.top,
      },
      {
        id: 'enquiries',
        title: 'Client Enquiries',
        icon: Inbox,
        status: 'Live',
        tone: 'accent',
        href: '/services/intelligent-automation',
        ...P.leftUpper,
      },
      {
        id: 'knowledge',
        title: 'Knowledge Base',
        icon: Library,
        status: 'Synced',
        tone: 'accent',
        href: '/services/artificial-intelligence',
        ...P.leftLower,
      },
      {
        id: 'output',
        title: 'Business Documents',
        icon: FileText,
        status: 'Ready',
        tone: 'accent',
        meta: 'auto',
        href: '/services/intelligent-automation',
        ...P.bottom,
      },
      {
        id: 'systems',
        title: 'Business Systems',
        icon: Cable,
        status: 'Live',
        tone: 'blue',
        href: '/services/system-integration',
        ...P.bottomRight,
      },
      {
        id: 'guard',
        title: 'Human Approval',
        icon: ShieldAlert,
        status: 'Watching',
        tone: 'coral',
        href: '/services/technology-consulting',
        ...P.right,
      },
    ],
    edges: [
      { from: 'enquiries', to: 'core', label: 'informs', tone: 'accent' },
      { from: 'knowledge', to: 'core', label: 'grounds', tone: 'accent' },
      { from: 'core', to: 'assistant', label: 'requests', tone: 'blue' },
      { from: 'core', to: 'output', label: 'produces', tone: 'accent' },
      { from: 'core', to: 'systems', label: 'updates', tone: 'blue' },
      { from: 'core', to: 'guard', label: 'escalates', tone: 'coral' },
    ],
  },
  {
    id: 'architecture',
    label: 'System Architecture',
    nodes: [
      {
        id: 'core',
        title: 'API Platform',
        icon: Boxes,
        status: 'Running',
        tone: 'blue',
        meta: 'typed APIs',
        primary: true,
        href: '/services/software-engineering',
        ...P.center,
      },
      {
        id: 'assistant',
        title: 'AI Services',
        icon: Bot,
        status: 'Running',
        tone: 'violet',
        href: '/services/artificial-intelligence',
        ...P.top,
      },
      {
        id: 'enquiries',
        title: 'Web Application',
        icon: Globe,
        status: 'Live',
        tone: 'accent',
        href: '/services/software-engineering',
        ...P.leftUpper,
      },
      {
        id: 'knowledge',
        title: 'Identity & Access',
        icon: Fingerprint,
        status: 'Live',
        tone: 'accent',
        href: '/services/software-engineering',
        ...P.leftLower,
      },
      {
        id: 'output',
        title: 'Database',
        icon: Database,
        status: 'Synced',
        tone: 'accent',
        href: '/services/software-engineering',
        ...P.bottom,
      },
      {
        id: 'systems',
        title: 'Integration Layer',
        icon: Blocks,
        status: 'Live',
        tone: 'blue',
        href: '/services/system-integration',
        ...P.bottomRight,
      },
      {
        id: 'guard',
        title: 'Monitoring',
        icon: MonitorCheck,
        status: 'Watching',
        tone: 'coral',
        href: '/services/digital-transformation',
        ...P.right,
      },
    ],
    edges: [
      { from: 'enquiries', to: 'core', label: 'calls', tone: 'accent' },
      { from: 'knowledge', to: 'core', label: 'secures', tone: 'accent' },
      { from: 'core', to: 'assistant', label: 'invokes', tone: 'blue' },
      { from: 'core', to: 'output', label: 'persists', tone: 'accent' },
      { from: 'core', to: 'systems', label: 'syncs', tone: 'blue' },
      { from: 'core', to: 'guard', label: 'reports', tone: 'coral' },
    ],
  },
]

export const toneColor: Record<Tone, string> = {
  accent: 'var(--st-accent)',
  blue: 'var(--st-blue)',
  violet: 'var(--st-violet)',
  coral: 'var(--st-coral)',
}

export const NODE_SIZE = { w: 176, h: 58, primaryW: 184, primaryH: 74 }

/** Anchor point on a node's edge facing another point. */
export function anchor(node: GraphNode, toward: { x: number; y: number }) {
  const w = (node.primary ? NODE_SIZE.primaryW : NODE_SIZE.w) / 2
  const h = (node.primary ? NODE_SIZE.primaryH : NODE_SIZE.h) / 2
  const dx = toward.x - node.x
  const dy = toward.y - node.y
  if (Math.abs(dx) / w > Math.abs(dy) / h)
    return { x: node.x + Math.sign(dx) * w, y: node.y, side: 'h' as const }
  return { x: node.x, y: node.y + Math.sign(dy) * h, side: 'v' as const }
}

export function edgePath(a: GraphNode, b: GraphNode) {
  const p = anchor(a, b)
  const q = anchor(b, a)
  const k = 0.5
  const c1 =
    p.side === 'h' ? { x: p.x + (q.x - p.x) * k, y: p.y } : { x: p.x, y: p.y + (q.y - p.y) * k }
  const c2 =
    q.side === 'h' ? { x: q.x + (p.x - q.x) * k, y: q.y } : { x: q.x, y: q.y + (p.y - q.y) * k }
  return {
    d: `M${p.x} ${p.y} C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${q.x} ${q.y}`,
    start: p,
    end: q,
    mid: { x: (p.x + 3 * c1.x + 3 * c2.x + q.x) / 8, y: (p.y + 3 * c1.y + 3 * c2.y + q.y) / 8 },
  }
}
