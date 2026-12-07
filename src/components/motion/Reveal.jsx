import { m } from 'motion/react'
import { fadeRise, stagger } from './variants'

const tags = { div: m.div, section: m.section, ul: m.ul, ol: m.ol, header: m.header }

/** Fade-and-rise when scrolled into view (once). */
export function Reveal({ children, className, staggerChildren = false, delay = 0, as = 'div' }) {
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

const itemTags = { div: m.div, li: m.li, article: m.article }

export function RevealItem({ children, className, as = 'div' }) {
  const Tag = itemTags[as]
  return (
    <Tag className={className} variants={fadeRise}>
      {children}
    </Tag>
  )
}
