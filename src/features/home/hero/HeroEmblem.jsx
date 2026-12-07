import { BrainCircuit, Cable, Code2, Workflow } from 'lucide-react'
import { Emblem } from '@/components/brand/Emblem'

const chips = [
  {
    label: 'Custom Software',
    icon: Code2,
    color: 'var(--st-accent)',
    pos: 'left-0 top-[12%]',
    delay: '0s',
  },
  {
    label: 'AI Solutions',
    icon: BrainCircuit,
    color: 'var(--st-violet)',
    pos: 'right-0 top-[24%]',
    delay: '-4s',
  },
  {
    label: 'Automation',
    icon: Workflow,
    color: 'var(--st-amber)',
    pos: 'left-[3%] bottom-[22%]',
    delay: '-8s',
  },
  {
    label: 'Integration',
    icon: Cable,
    color: 'var(--st-live)',
    pos: 'right-[2%] bottom-[10%]',
    delay: '-11s',
  },
]

/**
 * Simple hero visual: the Soria Tech emblem glowing inside slow orbit rings,
 * with the core service areas as small labels around it. Decorative only.
 */
export function HeroEmblem({ paused = false }) {
  const play = { animationPlayState: paused ? 'paused' : 'running' }
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[540px]">
      {/* Soft glow */}
      <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgb(66_232_213/22%),rgb(59_130_246/8%)_45%,transparent_70%)] blur-2xl" />

      {/* Orbit rings */}
      <div
        className="absolute inset-[4%] rounded-full border border-dashed border-node-line"
        style={{ animation: 'st-spin 90s linear infinite', ...play }}
      >
        <span className="absolute top-1/2 -left-1 size-2 rounded-full bg-accent shadow-[0_0_10px_var(--st-accent)]" />
      </div>
      <div
        className="absolute inset-[17%] rounded-full border border-[rgb(66_232_213/22%)]"
        style={{ animation: 'st-spin 60s linear infinite reverse', ...play }}
      >
        <span className="absolute -top-1 left-1/2 size-2 rounded-full bg-blue shadow-[0_0_10px_var(--st-blue)]" />
      </div>
      <div className="absolute inset-[30%] rounded-full border border-node-line bg-[radial-gradient(circle,rgb(10_26_52/85%),rgb(5_17_22/60%))] shadow-[inset_0_0_40px_rgb(66_232_213/10%),0_0_60px_rgb(66_232_213/12%)]" />

      {/* Emblem */}
      <div className="absolute inset-0 grid place-items-center">
        <Emblem className="w-[24%] drop-shadow-[0_0_24px_rgb(66_232_213/45%)]" />
      </div>

      {/* Service labels */}
      {chips.map((c) => {
        const Icon = c.icon
        return (
          <div
            key={c.label}
            className={`st-drift absolute ${c.pos} flex items-center gap-2 rounded-full border bg-[rgb(13_22_34/90%)] py-1.5 pr-3.5 pl-1.5 shadow-[0_12px_30px_rgb(0_0_0/40%)] backdrop-blur-sm`}
            style={{
              borderColor: `color-mix(in srgb, ${c.color} 40%, transparent)`,
              animationDelay: c.delay,
              ...play,
            }}
          >
            <span
              className="grid size-7 place-items-center rounded-full"
              style={{
                color: c.color,
                background: `color-mix(in srgb, ${c.color} 14%, transparent)`,
              }}
            >
              <Icon className="size-3.5" strokeWidth={1.9} />
            </span>
            <span className="text-[12px] font-medium whitespace-nowrap text-fg sm:text-[13px]">
              {c.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
