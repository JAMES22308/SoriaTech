import {
  Bell,
  Check,
  Database,
  FileInput,
  FileText,
  Inbox,
  Keyboard,
  ScanText,
  ShieldCheck,
  UserCheck,
  type LucideIcon,
} from 'lucide-react'

export interface WorkflowStep {
  id: string
  label: string
  detail: string
  icon: LucideIcon
  actor: 'person' | 'system' | 'review'
}

/** Illustrative scenario only: not a measurement from a client project. */
export const manualFlow: WorkflowStep[] = [
  {
    id: 'm1',
    label: 'Email arrives',
    detail: 'A document lands in a shared inbox and waits to be noticed.',
    icon: Inbox,
    actor: 'person',
  },
  {
    id: 'm2',
    label: 'Open and read',
    detail: 'Someone downloads the attachment and reads it.',
    icon: FileText,
    actor: 'person',
  },
  {
    id: 'm3',
    label: 'Retype details',
    detail: 'Key fields are typed into the business system by hand.',
    icon: Keyboard,
    actor: 'person',
  },
  {
    id: 'm4',
    label: 'Check for errors',
    detail: 'A colleague double-checks the entry, if there is time.',
    icon: UserCheck,
    actor: 'person',
  },
  {
    id: 'm5',
    label: 'File and follow up',
    detail: 'The document is filed and reminders are set manually.',
    icon: Bell,
    actor: 'person',
  },
]

export const automatedFlow: WorkflowStep[] = [
  {
    id: 'a1',
    label: 'Captured automatically',
    detail: 'Incoming documents are collected the moment they arrive.',
    icon: FileInput,
    actor: 'system',
  },
  {
    id: 'a2',
    label: 'Read and extracted',
    detail: 'AI identifies the document and extracts the key fields.',
    icon: ScanText,
    actor: 'system',
  },
  {
    id: 'a3',
    label: 'Validated',
    detail: 'Rules check the data and flag anything unusual or uncertain.',
    icon: ShieldCheck,
    actor: 'system',
  },
  {
    id: 'a4',
    label: 'Human approval',
    detail: 'A person reviews and approves, focusing only on what needs judgement.',
    icon: UserCheck,
    actor: 'review',
  },
  {
    id: 'a5',
    label: 'Systems updated',
    detail: 'Records, filing and follow-ups are completed and logged.',
    icon: Database,
    actor: 'system',
  },
]

export const doneIcon = Check
