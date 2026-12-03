import type { LucideIcon } from 'lucide-react'

export type ServiceSlug =
  | 'software-engineering'
  | 'artificial-intelligence'
  | 'intelligent-automation'
  | 'technology-consulting'
  | 'digital-transformation'
  | 'system-integration'

export interface Service {
  slug: ServiceSlug
  title: string
  short: string
  summary: string
  icon: LucideIcon
  offerings: { title: string; description: string }[]
  outcomes: string[]
  approach: string[]
}

export interface Solution {
  id: string
  problem: string
  description: string
  approach: string
  services: ServiceSlug[]
  icon: LucideIcon
}

export type WorkKind =
  | 'Software demonstration'
  | 'AI prototype'
  | 'Automation demonstration'
  | 'Technical experiment'
  | 'Internal R&D'

export type WorkStatus = 'Concept' | 'In development' | 'Available to demo' | 'Client project'

export interface WorkItem {
  slug: string
  title: string
  kind: WorkKind
  status: WorkStatus
  /** True only for real, approved client work with permission to publish. */
  isClientWork: boolean
  summary: string
  overview: string
  challenge: string
  solution: string
  architecture: string[]
  technologies: string[]
  process: string[]
  /** Only verified, client-approved results. Empty for demonstrations. */
  verifiedResults: string[]
  screenshots: { src: string; alt: string }[]
}

export interface Article {
  slug: string
  title: string
  description: string
  date: string
  author: string
  topic: string
  draft: boolean
  body: string
  readingMinutes: number
}

export interface FaqItem {
  question: string
  answer: string
}
