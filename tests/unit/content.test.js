import { describe, expect, it } from 'vitest'
import { services } from '@/content/services'
import { solutions } from '@/content/solutions'
import { work } from '@/content/work'

describe('content integrity', () => {
  it('has the six core services with unique slugs', () => {
    expect(services.map((s) => s.slug)).toEqual([
      'software-engineering',
      'artificial-intelligence',
      'intelligent-automation',
      'technology-consulting',
      'digital-transformation',
      'system-integration',
    ])
  })

  it('links every solution to existing services', () => {
    const slugs = new Set(services.map((s) => s.slug))
    for (const s of solutions) for (const slug of s.services) expect(slugs.has(slug)).toBe(true)
  })

  it('never claims results or client status for demonstrations', () => {
    for (const item of work.filter((w) => !w.isClientWork)) {
      expect(item.verifiedResults).toEqual([])
      expect(item.status).not.toBe('Client project')
    }
  })
})
