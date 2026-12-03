import { m } from 'motion/react'
import { ease } from './variants'

interface TextRevealProps {
  text: string
  className?: string
  delay?: number
}

/**
 * Editorial headline reveal: each word rises out of its own mask.
 * The visible words are aria-hidden; the full sentence is exposed once
 * through a visually hidden copy, so screen readers read it naturally.
 */
export function TextReveal({ text, className = '', delay = 0 }: TextRevealProps) {
  const words = text.split(' ')
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <m.span
        aria-hidden="true"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ staggerChildren: 0.045, delayChildren: delay }}
      >
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden pb-[0.08em] align-bottom"
          >
            <m.span
              className="inline-block"
              variants={{
                hidden: { y: '105%' },
                visible: { y: '0%', transition: { duration: 0.7, ease } },
              }}
            >
              {word}
              {i < words.length - 1 ? ' ' : ''}
            </m.span>
          </span>
        ))}
      </m.span>
    </span>
  )
}
