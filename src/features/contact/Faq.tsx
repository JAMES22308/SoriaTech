import { Reveal } from '@/components/motion/Reveal'
import { Accordion } from '@/components/ui/Accordion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { faqs } from '@/content/faq'

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="section-y">
      <div className="container-st grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Common questions." />
        <Reveal>
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </section>
  )
}
