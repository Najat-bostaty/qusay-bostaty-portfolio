import type { Variants } from 'framer-motion'

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.15, ease: smoothEase },
  },
}

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -44, y: 10, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: smoothEase },
  },
}

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 44, y: 10, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: smoothEase },
  },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94, filter: 'blur(5px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.25, ease: smoothEase },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.14,
    },
  },
}

export const timelineItem: Variants = {
  hidden: { opacity: 0, x: -24, y: 12 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.95, ease: smoothEase },
  },
}

export const timelineItemRight: Variants = {
  hidden: { opacity: 0, x: 24, y: 12 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.95, ease: smoothEase },
  },
}

export const viewportOptions = {
  once: false,
  amount: 0.3,
  margin: '-7% 0px -7% 0px',
} as const
