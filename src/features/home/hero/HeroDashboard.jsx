import { m, useReducedMotion } from 'motion/react'
import { Check, FileText, Mail, ShieldCheck, Sparkles, Database } from 'lucide-react'
import { useStepper } from '@/hooks/useStepper'
import { ease } from '@/components/motion/variants'

const tint = (color, pct, base = 'transparent') => `color-mix(in srgb, ${color} ${pct}%, ${base})`

const kpis = [
  {
    label: 'Hours saved / wk',
    value: '38.5',
    delta: '+12%',
    color: 'var(--st-accent)',
    spark: 'M0 18 L10 15 L20 16 L30 11 L40 12 L50 7 L60 8 L70 3',
  },
  {
    label: 'Automations',
    value: '24',
    delta: 'running',
    color: 'var(--st-amber)',
    spark: 'M0 14 L10 14 L20 10 L30 12 L40 8 L50 9 L60 5 L70 6',
  },
  {
    label: 'AI accuracy',
    value: '97.2%',
    delta: 'reviewed',
    color: 'var(--st-violet)',
    spark: 'M0 10 L10 8 L20 9 L30 6 L40 7 L50 5 L60 6 L70 4',
  },
]

const flow = [
  { kind: 'Intake', title: 'Email inbox', icon: Mail, color: 'var(--st-accent)' },
  { kind: 'AI', title: 'Extract fields', icon: Sparkles, color: 'var(--st-violet)' },
  { kind: 'Review', title: 'Human approval', icon: ShieldCheck, color: 'var(--st-coral)' },
  { kind: 'Sync', title: 'Accounts system', icon: Database, color: 'var(--st-live)' },
]

const feed = [
  'Invoice from supplier read and fields extracted',
  'Low-confidence total sent for human approval',
  'Approved record synced to the accounts system',
  'Client enquiry classified and routed to the right team',
]

function Label({ children }) {
  return <p className="font-mono text-[9px] tracking-[0.16em] text-fg-3 uppercase">{children}</p>
}

/**
 * Hero visual: a product-style "operations overview" window in the studio
 * theme. All figures are illustrative and labelled as simulated.
 */
export function HeroDashboard({ paused = false }) {
  const reduce = useReducedMotion() ?? false
  const step = useStepper(flow.length, 1700, !paused && !reduce)
  const active = reduce ? flow.length - 1 : step

  return (
    <div className="relative">
      {/* Glow behind the window */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_40%,rgb(66_232_213/14%),transparent_65%)]"
      />

      <div className="relative overflow-hidden rounded-xl border border-[#1d3338] bg-[#0a171b] shadow-[0_40px_120px_rgb(0_0_0/55%),0_0_0_1px_rgb(66_232_213/4%)]">
        {/* Title bar */}
        <div className="flex items-center gap-3 border-b border-[#1d3338] px-4 py-2.5">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <p className="mx-auto max-w-full truncate rounded-md border border-[#1d3338] bg-[#06121a] px-4 py-1 font-mono text-[10.5px] text-fg-3">
            soriatech / operations / <span className="text-fg">overview</span>
          </p>
          <span aria-hidden="true" className="w-12" />
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <Label>Operations overview</Label>
            <span className="flex items-center gap-3">
              <span className="rounded border border-amber/40 bg-amber/10 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.12em] text-amber uppercase">
                Simulated
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[9.5px] text-live">
                <span className="st-node-pulse size-1.5 rounded-full bg-live shadow-[0_0_6px_var(--st-live)]" />
                live
              </span>
            </span>
          </div>

          {/* KPI tiles */}
          <ul className="grid grid-cols-3 gap-2 sm:gap-3">
            {kpis.map((k) => (
              <li
                key={k.label}
                className="rounded-lg border p-2.5 sm:p-3"
                style={{ borderColor: tint(k.color, 30), background: tint(k.color, 5) }}
              >
                <p className="truncate font-mono text-[8.5px] tracking-[0.1em] text-fg-3 uppercase sm:text-[9px]">
                  {k.label}
                </p>
                <p className="mt-1.5 font-display text-lg leading-none font-semibold text-fg sm:text-[22px]">
                  {k.value}
                </p>
                <div className="mt-2 flex items-end justify-between gap-2">
                  <span className="font-mono text-[9px]" style={{ color: k.color }}>
                    {k.delta}
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 70 20"
                    className="hidden h-4 w-14 sm:block"
                    preserveAspectRatio="none"
                  >
                    <path d={k.spark} fill="none" strokeWidth="1.5" style={{ stroke: k.color }} />
                  </svg>
                </div>
              </li>
            ))}
          </ul>

          {/* Workflow run */}
          <div className="rounded-lg border border-[#1d3338] bg-[#06121a] p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <Label>Workflow · invoice-intake</Label>
              <span className="font-mono text-[9.5px] text-fg-2">
                step {String(active + 1).padStart(2, '0')} / 0{flow.length}
              </span>
            </div>
            <ol className="relative mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <span
                aria-hidden="true"
                className="absolute top-[2.15rem] right-[12%] left-[12%] hidden h-px bg-node-line sm:block"
              />
              {!reduce && (
                <m.span
                  aria-hidden="true"
                  className="absolute top-[2.15rem] left-[12%] hidden h-px origin-left bg-gradient-to-r from-accent via-violet to-live shadow-[0_0_10px_var(--st-accent)] sm:block"
                  style={{ width: '76%' }}
                  animate={{ scaleX: active / (flow.length - 1) }}
                  transition={{ duration: 0.8, ease }}
                />
              )}
              {flow.map((f, i) => {
                const Icon = f.icon
                const on = i === active
                const done = i <= active
                return (
                  <li
                    key={f.kind}
                    className="relative overflow-hidden rounded-lg border font-mono transition-[border-color,box-shadow] duration-500"
                    style={{
                      borderColor: done ? f.color : 'var(--st-node-line)',
                      background: tint(f.color, done ? 8 : 3, '#0b1519'),
                      boxShadow: on ? `0 0 18px ${tint(f.color, 45)}` : 'none',
                    }}
                  >
                    <span
                      className="flex h-4 items-center justify-between px-2 text-[8px] font-semibold tracking-[0.12em] uppercase transition-colors duration-500"
                      style={{
                        background: done ? f.color : 'var(--st-surface-2)',
                        color: done ? '#06120f' : 'var(--st-fg-3)',
                      }}
                    >
                      <span>{f.kind}</span>
                      <span>0{i + 1}</span>
                    </span>
                    <span className="flex items-center gap-2 px-2 py-2">
                      <span
                        className="grid size-6 shrink-0 place-items-center rounded-md border"
                        style={{
                          color: f.color,
                          borderColor: tint(f.color, 30),
                          background: tint(f.color, 12),
                        }}
                      >
                        <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
                      </span>
                      <span className="min-w-0 font-sans text-[10.5px] leading-tight font-medium text-fg">
                        {f.title}
                      </span>
                    </span>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Activity */}
          <div>
            <Label>Activity</Label>
            <ul className="mt-2 space-y-1.5">
              {feed.slice(0, 3).map((text, i) => {
                const on = i === Math.min(active, 2)
                return (
                  <li
                    key={text}
                    className={`flex items-center gap-2.5 rounded-md border px-2.5 py-1.5 text-[11px] transition-colors duration-500 ${on ? 'border-accent/40 bg-accent/5 text-fg' : 'border-[#1d3338] text-fg-2'}`}
                  >
                    <FileText aria-hidden="true" className="size-3.5 shrink-0 text-fg-3" />
                    <span className="flex-1 truncate">{text}</span>
                    <span className="font-mono text-[9px] text-fg-3">
                      {i === 0 ? 'now' : `${i * 2}m`}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-end gap-4 border-t border-[#1d3338] px-4 py-2.5 font-mono text-[9.5px] text-fg-3">
          <span>last sync · 2m ago</span>
          <span className="flex items-center gap-1.5 text-live">
            <span className="size-1.5 rounded-full bg-live" />
            all systems normal
          </span>
        </div>
      </div>

      {/* Floating cards (desktop): placed over empty chrome, never over content */}
      <div
        aria-hidden="true"
        className="st-drift absolute -top-7 -right-6 hidden w-56 rounded-xl border border-violet/40 bg-[rgb(13_22_34/94%)] p-3 shadow-[0_20px_50px_rgb(0_0_0/50%),0_0_24px_rgb(167_139_250/18%)] backdrop-blur-sm xl:block"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg border border-violet/30 bg-violet/12 text-violet">
            <Sparkles className="size-4" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-fg">AI Assistant</p>
            <p className="flex items-center gap-1.5 font-mono text-[9.5px] text-fg-2">
              <span className="st-node-pulse size-1.5 rounded-full bg-violet" /> drafting reply
            </p>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="st-drift absolute -bottom-8 -left-10 hidden w-60 rounded-xl border border-live/40 bg-[rgb(13_22_34/94%)] p-3 shadow-[0_20px_50px_rgb(0_0_0/50%),0_0_24px_rgb(52_211_153/16%)] backdrop-blur-sm [animation-delay:-6s] xl:block"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg border border-live/30 bg-live/12 text-live">
            <Check className="size-4" strokeWidth={2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-fg">Human approval</p>
            <p className="font-mono text-[9.5px] text-fg-2">approved · people in control</p>
          </div>
        </div>
      </div>
    </div>
  )
}
