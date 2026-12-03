import { Reveal } from '@/components/motion/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { NetworkField } from '@/components/canvas/NetworkField'

interface ContactCtaProps {
  title?: string
  text?: string
}

export function ContactCta({
  title = 'Let’s build something intelligent.',
  text = 'Tell us what’s slowing you down.',
}: ContactCtaProps) {
  return (
    <section aria-labelledby="cta-title" className="pt-14 pb-[var(--st-space-section)]">
      <div className="container-st">
        <Reveal className="relative overflow-hidden rounded-xl border border-[#1d3338] bg-[#06121a] shadow-[0_40px_120px_rgb(0_0_0/45%)]">
          <div className="flex items-center gap-3 border-b border-[#1d3338] px-4 py-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
            </span>
            <p className="font-mono text-[10px] tracking-[0.16em] text-fg-3 uppercase">
              <span className="text-accent">/ Start</span> · new-project
            </p>
            <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] text-live">
              <span className="st-node-pulse size-1.5 rounded-full bg-live" /> Ready
            </span>
          </div>
          <div className="relative px-7 py-16 text-center sm:py-24">
            <NetworkField density={0.5} />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgb(66_232_213/10%),transparent_65%)]"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2
                id="cta-title"
                className="font-display text-[clamp(2rem,1.3rem+3vw,3.5rem)] leading-[1.05] font-semibold text-balance-tight tracking-[-0.02em]"
              >
                {title}
              </h2>
              <p className="mt-4 text-lg text-fg-2">{text}</p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink to="/contact" arrow className="shadow-[0_0_28px_rgb(66_232_213/35%)]">
                  Start a project
                </ButtonLink>
                <ButtonLink to="/services" variant="secondary">
                  View services
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
