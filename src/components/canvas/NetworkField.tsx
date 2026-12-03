import { useCallback, useMemo, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { useCanvasLoop } from '@/hooks/useCanvasLoop'

interface NetworkFieldProps {
  density?: number
  className?: string
}

function seeded(seed: number) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

/**
 * Ambient starfield of data points with faint connecting lines, drifting
 * slowly with depth. Purely decorative background.
 */
export function NetworkField({ density = 1, className = '' }: NetworkFieldProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion() ?? false

  const points = useMemo(() => {
    const rand = seeded(42)
    return Array.from({ length: Math.round(220 * density) }, () => ({
      x: rand(),
      y: rand(),
      z: 0.2 + rand() * 0.8,
      tint: rand(),
      phase: rand() * Math.PI * 2,
    }))
  }, [density])

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, { w, h }: { w: number; h: number }, t: number) => {
      ctx.clearRect(0, 0, w, h)
      const pos = points.map((p) => ({
        x: ((p.x * w + t * 6 * p.z) % (w + 20)) - 10,
        y: p.y * h + Math.sin(t * 0.3 + p.phase) * 4 * p.z,
        p,
      }))
      // Faint links between near neighbours (only the nearer layer)
      ctx.lineWidth = 0.6
      for (let i = 0; i < pos.length; i++) {
        const a = pos[i]!
        if (a.p.z < 0.55) continue
        for (let j = i + 1; j < Math.min(pos.length, i + 18); j++) {
          const b = pos[j]!
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < 90) {
            ctx.strokeStyle = `rgba(56,120,150,${(0.16 * (1 - d / 90)).toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      for (const { x, y, p } of pos) {
        const twinkle = 0.55 + 0.45 * Math.sin(t * 1.2 + p.phase)
        const color = p.tint > 0.93 ? '255,122,92' : p.tint > 0.6 ? '66,232,213' : '120,170,210'
        ctx.fillStyle = `rgba(${color},${(0.12 + p.z * 0.45 * twinkle).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(x, y, 0.5 + p.z * 1.1, 0, Math.PI * 2)
        ctx.fill()
      }
    },
    [points],
  )

  useCanvasLoop(ref, { draw, animate: !reduce })
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
    />
  )
}
