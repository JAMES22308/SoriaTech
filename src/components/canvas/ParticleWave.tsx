import { useCallback, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { useCanvasLoop } from '@/hooks/useCanvasLoop'

/**
 * Flowing particle terrain: a perspective grid of points displaced by
 * travelling sine waves, turquoise fading into coral. Decorative.
 */
export function ParticleWave({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion() ?? false

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, { w, h }: { w: number; h: number }, t: number) => {
      ctx.clearRect(0, 0, w, h)
      const cols = Math.min(150, Math.round(w / 9))
      const rows = 22
      for (let r = 0; r < rows; r++) {
        const depth = r / (rows - 1) // 0 far, 1 near
        const y0 = h * (0.25 + depth * 0.8)
        const spread = 0.65 + depth * 0.55
        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1)
          const x = w / 2 + (u - 0.5) * w * spread
          const wave =
            Math.sin(u * 9 + t * 0.6 + r * 0.35) * 10 * (0.4 + depth) +
            Math.sin(u * 3.3 - t * 0.35 + r * 0.2) * 14 * (0.3 + depth)
          const y = y0 + wave
          if (y > h || y < 0) continue
          // Turquoise on the left, coral to the right (as in the reference)
          const warm = Math.max(0, (u - 0.62) / 0.38)
          const red = Math.round(66 + (255 - 66) * warm)
          const green = Math.round(232 + (122 - 232) * warm)
          const blue = Math.round(213 + (92 - 213) * warm)
          const alpha = (0.08 + depth * 0.5) * (0.6 + 0.4 * Math.sin(u * 20 + t + r))
          ctx.fillStyle = `rgba(${red},${green},${blue},${alpha.toFixed(3)})`
          ctx.fillRect(x, y, 0.8 + depth * 1.3, 0.8 + depth * 1.3)
        }
      }
    },
    [],
  )

  useCanvasLoop(ref, { draw, animate: !reduce })
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-full w-full ${className}`}
    />
  )
}
