/** Shared timing so every animation on the site feels related. */
export const ease = [0.22, 1, 0.36, 1]

export const durations = {
  micro: 0.18,
  content: 0.45,
  page: 0.35,
}

export const contentTransition = { duration: durations.content, ease }

export const fadeRise = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: contentTransition },
}

export const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: contentTransition },
}

export const stagger = (gap = 0.08, delay = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
})

export const pageTransition = {
  initial: { opacity: 0, y: 10 },
  enter: { opacity: 1, y: 0, transition: { duration: durations.page, ease } },
}
