import { Reveal } from '@/components/motion/Reveal'
import { TextReveal } from '@/components/motion/TextReveal'

export function SectionHeading({ eyebrow, title, intro, align = 'left', id, as = 'h2' }) {
  const Heading = as
  const centered = align === 'center'
  return (
    <Reveal className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow">
        <span aria-hidden="true">/ </span>
        {eyebrow}
      </p>
      <Heading
        id={id}
        className={`mt-4 font-display font-semibold text-balance-tight tracking-[-0.02em] ${as === 'h1' ? 'text-4xl' : 'text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-[1.05]'}`}
      >
        {typeof title === 'string' ? <TextReveal text={title} /> : title}
      </Heading>
      {intro && <p className="mt-5 text-lg text-fg-2">{intro}</p>}
    </Reveal>
  )
}
