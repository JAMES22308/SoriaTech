import { useReducedMotion, m, AnimatePresence } from 'motion/react'
import { Check, CircleAlert, Play, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { ease } from '@/components/motion/variants'
import { useScriptedRun } from '@/hooks/useScriptedRun'

// Stages: 0 read, 1 extract, 2 validate, 3 awaiting approval, 4 approved
const DELAYS = [300, 1500, 1600, 1200, 0]

const fields = [
  { key: 'Supplier', value: 'Example Supplier Ltd', confidence: 99 },
  { key: 'Invoice no.', value: 'INV-0042', confidence: 98 },
  { key: 'Date', value: '18 Nov 2026', confidence: 97 },
  { key: 'Total (incl. GST)', value: '$1,380.00', confidence: 96 },
  { key: 'Purchase order', value: 'Not found', confidence: 41 },
]

const checks = [
  { label: 'GST is 15% of the subtotal', ok: true },
  { label: 'Supplier matches an existing record', ok: true },
  { label: 'Purchase order number present', ok: false },
]

export function DocumentSimulation() {
  const reduce = useReducedMotion() ?? false
  const { stage, run, reset } = useScriptedRun(DELAYS, reduce)
  const started = stage > -1 || stage === -0.5
  const approved = stage >= 4

  const status =
    stage < 0 && stage !== -0.5
      ? 'Ready. Run the simulation to process the sample invoice.'
      : stage <= 0
        ? 'Reading the document…'
        : stage === 1
          ? 'Extracting key fields…'
          : stage === 2
            ? 'Validating against business rules…'
            : stage === 3
              ? 'One item needs a person: review and approve.'
              : 'Approved. Record created in the accounting system (simulated).'

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Sample document */}
      <div className="relative overflow-hidden rounded-md border border-line bg-[#f4f6f8] p-6 text-[#1b2430] sm:p-8">
        <p className="font-mono text-[0.625rem] tracking-[0.14em] text-[#556070] uppercase">
          Sample document · fictitious
        </p>
        <div className="mt-4 flex items-start justify-between">
          <div>
            <p className="font-display text-lg font-semibold">Example Supplier Ltd</p>
            <p className="text-xs text-[#5b6675]">12 Sample Street, Anytown</p>
          </div>
          <p className="font-display text-sm font-semibold tracking-wide">TAX INVOICE</p>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-y-1 text-xs">
          <dt className="text-[#5b6675]">Invoice</dt>
          <dd>
            <span className={highlight(stage, 1)}>INV-0042</span>
          </dd>
          <dt className="text-[#5b6675]">Date</dt>
          <dd>
            <span className={highlight(stage, 1)}>18 Nov 2026</span>
          </dd>
        </dl>
        <table className="mt-5 w-full text-left text-xs">
          <thead className="border-b border-[#d5dbe2] text-[#5b6675]">
            <tr>
              <th className="py-1.5 font-medium">Description</th>
              <th className="py-1.5 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[#e3e7ec]">
              <td className="py-1.5">Consulting services</td>
              <td className="py-1.5 text-right">$1,200.00</td>
            </tr>
            <tr>
              <td className="py-1.5 text-[#5b6675]">GST 15%</td>
              <td className="py-1.5 text-right">$180.00</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-3 flex justify-between border-t border-[#1b2430] pt-2 text-sm font-semibold">
          <span>Total</span>
          <span className={highlight(stage, 1)}>$1,380.00</span>
        </p>
        {/* Scan line */}
        <AnimatePresence>
          {stage === 0 || stage === -0.5 ? (
            <m.div
              key="scan"
              className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#42E8D5]/35 to-transparent"
              initial={{ top: '-15%' }}
              animate={{ top: '100%' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: 'linear' }}
              aria-hidden="true"
            />
          ) : null}
        </AnimatePresence>
      </div>

      {/* Processing panel */}
      <div className="flex flex-col rounded-md border border-line bg-bg/60 p-5 sm:p-6">
        <p className="text-sm text-fg-2" aria-live="polite">
          <span
            className={`mr-2 inline-block size-2 rounded-full align-middle ${started && !approved ? 'animate-pulse bg-accent' : approved ? 'bg-accent' : 'bg-fg-3'}`}
          />
          {status}
        </p>

        <h3 className="mt-6 font-mono text-[0.625rem] tracking-[0.14em] text-fg-3 uppercase">
          Extracted fields
        </h3>
        <ul className="mt-3 space-y-1.5">
          {fields.map((f, i) => {
            const shown = stage >= 1
            return (
              <m.li
                key={f.key}
                className="grid grid-cols-[1fr_auto_3rem] items-center gap-3 rounded-sm border border-line-soft bg-surface/50 px-3 py-2 text-xs"
                initial={false}
                animate={{ borderColor: shown ? 'rgba(66,232,213,0.25)' : 'rgba(36,50,69,0.55)' }}
                transition={{ duration: 0.3, delay: shown ? i * 0.15 : 0 }}
              >
                <span className="text-fg-3">{f.key}</span>
                <span className={f.confidence < 60 && shown ? 'text-[#f5c451]' : 'text-fg'}>
                  {shown ? f.value : '—'}
                </span>
                <span className="text-right font-mono text-fg-3">
                  {shown ? `${f.confidence}%` : ''}
                </span>
              </m.li>
            )
          })}
        </ul>

        <h3 className="mt-6 font-mono text-[0.625rem] tracking-[0.14em] text-fg-3 uppercase">
          Validation
        </h3>
        <ul className="mt-3 space-y-2 text-sm">
          {checks.map((c, i) => {
            const shown = stage >= 2
            return (
              <m.li
                key={c.label}
                className="flex items-center gap-2"
                initial={false}
                animate={{ x: shown ? 0 : 0 }}
                transition={{ duration: 0.3, ease, delay: shown ? i * 0.2 : 0 }}
              >
                {shown ? (
                  c.ok ? (
                    <Check aria-label="Passed" className="size-4 text-accent" />
                  ) : (
                    <CircleAlert aria-label="Needs review" className="size-4 text-[#f5c451]" />
                  )
                ) : (
                  <span className="size-4 rounded-full border border-line" aria-hidden="true" />
                )}
                <span className={shown ? 'text-fg-2' : 'text-fg-3'}>{c.label}</span>
              </m.li>
            )
          })}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {!started && (
            <Button onClick={() => run(0, 3)}>
              <Play aria-hidden="true" className="size-4" /> Run simulation
            </Button>
          )}
          {stage === 3 && (
            <>
              <Button onClick={() => run(4, 4)}>
                <Check aria-hidden="true" className="size-4" /> Approve record
              </Button>
              <Button variant="secondary" onClick={reset}>
                Send back
              </Button>
            </>
          )}
          {(approved || (started && stage < 3)) && (
            <Button variant="secondary" onClick={reset} disabled={!approved}>
              <RotateCcw aria-hidden="true" className="size-4" /> Reset
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

function highlight(stage: number, at: number) {
  return `px-0.5 transition-colors duration-500 rounded-[2px] ${stage >= at ? 'bg-[#42E8D5]/35 outline outline-1 outline-[#1fb5a6]' : ''}`
}
