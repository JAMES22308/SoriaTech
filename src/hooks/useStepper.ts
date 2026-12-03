import { useEffect, useState } from 'react'

/**
 * Advances 0..steps-1 on an interval while `running`; otherwise holds.
 * Used to drive scripted, looping diagram animations.
 */
export function useStepper(steps: number, intervalMs: number, running: boolean): number {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!running) return undefined
    const id = window.setInterval(() => setStep((s) => (s + 1) % steps), intervalMs)
    return () => window.clearInterval(id)
  }, [steps, intervalMs, running])
  return step
}
