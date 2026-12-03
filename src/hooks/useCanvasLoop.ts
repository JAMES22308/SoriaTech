import { useEffect, type RefObject } from 'react'

interface LoopOptions {
  /** Draw one frame. `t` is seconds; `animate` false = draw a still frame. */
  draw: (
    ctx: CanvasRenderingContext2D,
    size: { w: number; h: number },
    t: number,
    animate: boolean,
  ) => void
  animate: boolean
}

/**
 * Runs a canvas render loop that sizes to its element, honours device pixel
 * ratio, pauses off-screen / in hidden tabs, and cleans up on unmount.
 */
export function useCanvasLoop(
  ref: RefObject<HTMLCanvasElement | null>,
  { draw, animate }: LoopOptions,
) {
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return undefined

    let w = 0
    let h = 0
    let frame = 0
    let visible = true
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!animate) draw(ctx, { w, h }, 0, false)
    }
    const loop = (time: number) => {
      draw(ctx, { w, h }, time / 1000, true)
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      if (animate && visible && !document.hidden && !frame) frame = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    resize()
    start()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting)
      if (visible) start()
      else stop()
    })
    io.observe(canvas)
    const onVisibility = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [ref, draw, animate])
}
