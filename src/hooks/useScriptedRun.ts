import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Plays a scripted sequence of stages with delays (for simulations).
 * Stage -1 = idle. Timers are cleared on reset and unmount.
 */
export function useScriptedRun(delays: number[], fast = false) {
  const [stage, setStage] = useState(-1)
  const timers = useRef<number[]>([])

  const clear = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }, [])

  const run = useCallback(
    (from = 0, to = delays.length - 1) => {
      clear()
      let total = 0
      for (let i = from; i <= to; i++) {
        total += fast ? 80 : delays[i]!
        timers.current.push(window.setTimeout(() => setStage(i), total))
      }
      setStage(from === 0 ? -0.5 : from - 1) // -0.5 = starting
    },
    [clear, delays, fast],
  )

  const reset = useCallback(() => {
    clear()
    setStage(-1)
  }, [clear])

  useEffect(() => clear, [clear])

  return { stage, run, reset }
}
