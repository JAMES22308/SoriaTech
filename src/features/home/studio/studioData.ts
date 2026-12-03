export type Kind = 'trigger' | 'ai' | 'tool' | 'action'
export type Side = 't' | 'r' | 'b' | 'l'

export const kindStyle: Record<Kind, { label: string; color: string }> = {
  trigger: { label: 'Trigger', color: 'var(--st-accent)' },
  ai: { label: 'AI', color: 'var(--st-violet)' },
  tool: { label: 'Tool', color: 'var(--st-amber)' },
  action: { label: 'Action', color: 'var(--st-coral)' },
}

export interface StudioNode {
  id: string
  num: string
  kind: Kind
  /** Extra header text after the kind, e.g. the model. */
  tag?: string
  title: string
  subtitle: string
  x: number
  y: number
  w: number
  h: number
  /** Inspector content. */
  model: string
  prompt: string[]
  settings: { label: string; value: number; min: number; max: number; step: number }[]
  tools: string[]
  outputs?: string[]
}

export interface StudioEdge {
  from: string
  to: string
  fromSide: Side
  toSide: Side
  label?: string
  /** Vertical offset of the output port (for multi-output nodes). */
  fromOffset?: number
}

/** Canvas design space. */
export const CANVAS_W = 560
export const CANVAS_H = 450

export const studioNodes: StudioNode[] = [
  {
    id: 'n1',
    num: '01',
    kind: 'trigger',
    title: 'New document',
    subtitle: 'on email attachment',
    x: 24,
    y: 24,
    w: 150,
    h: 66,
    model: 'Inbox trigger',
    prompt: [
      'Watch the accounts inbox.',
      'Start a run for each PDF or image',
      'attachment received.',
    ],
    settings: [{ label: 'Poll interval (min)', value: 5, min: 1, max: 30, step: 1 }],
    tools: [],
  },
  {
    id: 'n2',
    num: '02',
    kind: 'ai',
    tag: 'Extraction model',
    title: 'Extract & classify',
    subtitle: 'temperature 0.2 · tools: 2 enabled',
    x: 196,
    y: 108,
    w: 178,
    h: 86,
    model: 'Language model · generic',
    prompt: [
      'You are an accounts assistant.',
      'Read the document and return:',
      '→ document type',
      '→ supplier, date, total, GST',
      '→ confidence for each field',
      'Flag anything below 0.9 for review.',
    ],
    settings: [
      { label: 'Temperature', value: 0.2, min: 0, max: 1, step: 0.1 },
      { label: 'Confidence threshold', value: 0.9, min: 0.5, max: 1, step: 0.05 },
    ],
    tools: ['validate_fields', 'match_records'],
    outputs: ['valid', 'needs review'],
  },
  {
    id: 'n3',
    num: '03',
    kind: 'tool',
    title: 'Validate fields',
    subtitle: 'check totals & dates',
    x: 366,
    y: 246,
    w: 152,
    h: 66,
    model: 'Rules engine',
    prompt: [
      'Subtotal + GST must equal total.',
      'Date must not be in the future.',
      'Supplier must be on file.',
    ],
    settings: [{ label: 'Rounding tolerance ($)', value: 0.05, min: 0, max: 1, step: 0.05 }],
    tools: [],
  },
  {
    id: 'n4',
    num: '04',
    kind: 'tool',
    title: 'Match records',
    subtitle: 'find supplier & order',
    x: 96,
    y: 262,
    w: 152,
    h: 66,
    model: 'Database lookup',
    prompt: [
      'Look up the supplier by name or',
      'GST number, then match an open',
      'purchase order if one exists.',
    ],
    settings: [{ label: 'Match strictness', value: 0.8, min: 0.5, max: 1, step: 0.05 }],
    tools: [],
  },
  {
    id: 'n5',
    num: '05',
    kind: 'action',
    title: 'Request approval',
    subtitle: 'finance approver queue',
    x: 370,
    y: 360,
    w: 160,
    h: 66,
    model: 'Human-in-the-loop',
    prompt: [
      'Send a summary to an approver.',
      'Nothing is posted until a person',
      'approves or edits the draft.',
    ],
    settings: [{ label: 'Reminder after (hrs)', value: 24, min: 4, max: 72, step: 4 }],
    tools: [],
  },
  {
    id: 'n6',
    num: '06',
    kind: 'action',
    title: 'Update system',
    subtitle: 'draft record created',
    x: 96,
    y: 362,
    w: 152,
    h: 66,
    model: 'System integration',
    prompt: [
      'Create a draft bill in the',
      'accounting system with the',
      'extracted and matched fields.',
    ],
    settings: [{ label: 'Retry attempts', value: 3, min: 0, max: 5, step: 1 }],
    tools: [],
  },
]

export const studioEdges: StudioEdge[] = [
  { from: 'n1', to: 'n2', fromSide: 'r', toSide: 't' },
  { from: 'n2', to: 'n3', fromSide: 'r', toSide: 't', label: 'valid', fromOffset: -12 },
  { from: 'n2', to: 'n5', fromSide: 'r', toSide: 'r', label: 'needs review', fromOffset: 14 },
  { from: 'n2', to: 'n4', fromSide: 'b', toSide: 't' },
  { from: 'n4', to: 'n6', fromSide: 'b', toSide: 't' },
  { from: 'n3', to: 'n6', fromSide: 'b', toSide: 'r' },
]

/** Order the scripted test run visits nodes in. */
export const runOrder = ['n1', 'n2', 'n4', 'n3', 'n6', 'n5']

export const palette: { kind: Kind; items: string[] }[] = [
  { kind: 'trigger', items: ['New document', 'Schedule', 'Web form'] },
  { kind: 'ai', items: ['Extraction model', 'Classification model', 'Summary model'] },
  { kind: 'tool', items: ['Validate fields', 'Match records', 'Search knowledge'] },
  { kind: 'action', items: ['Request approval', 'Update system', 'Send email'] },
]

const dir: Record<Side, [number, number]> = { t: [0, -1], r: [1, 0], b: [0, 1], l: [-1, 0] }

export function port(node: StudioNode, side: Side, offset = 0) {
  const headerH = 20
  const bodyMid = node.y + headerH + (node.h - headerH) / 2 + offset
  switch (side) {
    case 't':
      return { x: node.x + node.w / 2, y: node.y }
    case 'b':
      return { x: node.x + node.w / 2, y: node.y + node.h }
    case 'l':
      return { x: node.x, y: bodyMid }
    case 'r':
      return { x: node.x + node.w, y: bodyMid }
  }
}

export function studioPath(a: StudioNode, b: StudioNode, edge: StudioEdge) {
  const p = port(a, edge.fromSide, edge.fromOffset)
  const q = port(b, edge.toSide)
  const k =
    edge.fromSide === edge.toSide ? 46 : Math.max(40, Math.hypot(q.x - p.x, q.y - p.y) * 0.45)
  const [ax, ay] = dir[edge.fromSide]
  const [bx, by] = dir[edge.toSide]
  const c1 = { x: p.x + ax * k, y: p.y + ay * k }
  const c2 = { x: q.x + bx * k, y: q.y + by * k }
  return {
    d: `M${p.x} ${p.y} C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${q.x} ${q.y}`,
    p,
    q,
    mid: { x: (p.x + 3 * c1.x + 3 * c2.x + q.x) / 8, y: (p.y + 3 * c1.y + 3 * c2.y + q.y) / 8 },
  }
}
