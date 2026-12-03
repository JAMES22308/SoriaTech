import type { Transition, Variants } from 'motion/react'

/** Shared timing so every animation on the site feels related. */
export const ease = [0.22, 1, 0.36, 1] as const

export const durations = {
  micro: 0.18,
  content: 0.45,
  page: 0.35,
} as const

export const contentTransition: Transition = { duration: durations.content, ease }

export const fadeRise: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: contentTransition },
}

export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: contentTransition },
}

export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
})

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 10 },
  enter: { opacity: 1, y: 0, transition: { duration: durations.page, ease } },
}
