import {
  Cable,
  FileSearch,
  Keyboard,
  LayoutDashboard,
  Library,
  Repeat,
  ShieldCheck,
} from 'lucide-react'
import type { Solution } from '@/types/content'

export const solutions: Solution[] = [
  {
    id: 'repetitive-admin',
    problem: 'Too much time lost to repetitive admin',
    description:
      'Skilled people spend hours on scheduling, follow-ups, status updates and copy-paste tasks.',
    approach:
      'Automate the routine steps, keep people in charge of exceptions, and report on what was done.',
    services: ['intelligent-automation', 'software-engineering'],
    icon: Repeat,
  },
  {
    id: 'document-processing',
    problem: 'Documents arrive faster than they can be processed',
    description: 'Invoices, forms and correspondence are read, retyped and filed by hand.',
    approach:
      'Extract and validate the information automatically, then route it to the right system for review.',
    services: ['intelligent-automation', 'artificial-intelligence'],
    icon: FileSearch,
  },
  {
    id: 'knowledge-access',
    problem: 'Knowledge is hard to find',
    description:
      'Answers live in shared drives, inboxes and the heads of a few experienced people.',
    approach:
      'A secure knowledge assistant that answers questions from your approved material, with sources.',
    services: ['artificial-intelligence'],
    icon: Library,
  },
  {
    id: 'disconnected-systems',
    problem: 'Systems that do not talk to each other',
    description: 'The same information lives in several places and is updated by hand in each.',
    approach:
      'Integrate the systems through their APIs so data is entered once and stays consistent.',
    services: ['software-engineering', 'intelligent-automation'],
    icon: Cable,
  },
  {
    id: 'manual-data-entry',
    problem: 'Manual data entry and the errors that come with it',
    description: 'Re-keying information is slow, tedious and a common source of mistakes.',
    approach:
      'Capture data once at the source, validate it automatically and flag anything unusual.',
    services: ['intelligent-automation'],
    icon: Keyboard,
  },
  {
    id: 'operational-platforms',
    problem: 'Outgrown spreadsheets and off-the-shelf tools',
    description: 'The business has changed, but its tools have not kept up.',
    approach: 'A custom operational platform designed around how your team really works.',
    services: ['software-engineering', 'technology-consulting'],
    icon: LayoutDashboard,
  },
  {
    id: 'secure-ai',
    problem: 'Wanting AI without risking sensitive data',
    description: 'Teams want the benefits of AI but worry about privacy, accuracy and control.',
    approach:
      'A governed AI rollout: clear policies, private infrastructure where needed and human approval.',
    services: ['artificial-intelligence', 'technology-consulting'],
    icon: ShieldCheck,
  },
]
