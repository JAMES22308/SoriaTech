import type { ElementType, ReactNode } from 'react'
import { m } from 'motion/react'
import { fadeRise, stagger } from './variants'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Stagger direct <RevealItem> children instead of revealing as one block. */
  staggerChildren?: boolean
  delay?: number
  as?: 'div' | 'section' | 'ul' | 'ol' | 'header'
}

const tags = { div: m.div, section: m.section, ul: m.ul, ol: m.ol, header: m.header }

/** Fade-and-rise when scrolled into view (once). */
export function Reveal({
  children,
  className,
  staggerChildren = false,
  delay = 0,
  as = 'div',
}: RevealProps) {
  const Tag = tags[as]
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      variants={staggerChildren ? stagger(0.08, delay) : fadeRise}
    >
      {children}
    </Tag>
  )
}

interface RevealItemProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'li' | 'article'
}

const itemTags: Record<string, ElementType> = { div: m.div, li: m.li, article: m.article }

export function RevealItem({ children, className, as = 'div' }: RevealItemProps) {
  const Tag = itemTags[as]!
  return (
    <Tag className={className} variants={fadeRise}>
      {children}
    </Tag>
  )
}
