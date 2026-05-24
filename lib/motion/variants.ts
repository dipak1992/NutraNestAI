import type { Variants, Transition } from 'framer-motion'

// ─── Premium Easing ─────────────────────────────────────────────────────────
// Custom cubic-bezier for premium feel (fast start, smooth deceleration)
export const premiumEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const premiumSpring: Transition = {
  type: 'spring',
  stiffness: 100,
  damping: 30,
}

export const snappySpring: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
}

// ─── Viewport Config ────────────────────────────────────────────────────────
export const viewportConfig = {
  once: true,
  margin: '-80px' as const,
}

// ─── Fade Up (primary scroll reveal) ────────────────────────────────────────
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: premiumEase },
  },
}

// ─── Fade In (no movement) ──────────────────────────────────────────────────
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: premiumEase },
  },
}

// ─── Fade Left / Right ──────────────────────────────────────────────────────
export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: premiumEase },
  },
}

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: premiumEase },
  },
}

// ─── Scale Up (hero image, modals) ──────────────────────────────────────────
export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: premiumEase },
  },
}

// ─── Stagger Container ──────────────────────────────────────────────────────
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

export const staggerContainerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
}

export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.15,
    },
  },
}

// ─── Stagger Item (child of stagger container) ──────────────────────────────
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: premiumEase },
  },
}

// ─── Row Stagger (for tables) ───────────────────────────────────────────────
export const rowStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
}

export const rowItem: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: premiumEase },
  },
}

// ─── Chat Bubble (sequential reveal) ────────────────────────────────────────
export const chatBubbleContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
}

export const chatBubble: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: premiumEase },
  },
}

// ─── Modal (exit intent, dialogs) ───────────────────────────────────────────
export const modalBackdrop: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
}

export const modalContent: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 30 },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: { duration: 0.15, ease: premiumEase },
  },
}

// ─── Number Badge (spring bounce) ───────────────────────────────────────────
export const badgePop: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 20 },
  },
}

// ─── Hero-specific (mount animations) ───────────────────────────────────────
export const heroHeadline: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: premiumEase, delay: 0 },
  },
}

export const heroSubheadline: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: premiumEase, delay: 0.2 },
  },
}

export const heroCTA: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: premiumEase, delay: 0.4 },
  },
}

export const heroImage: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: premiumEase, delay: 0.15 },
  },
}

// ─── CTA Pulse (idle attention) ─────────────────────────────────────────────
export const ctaPulse: Variants = {
  idle: {
    boxShadow: [
      '0 4px 14px rgba(217, 119, 87, 0.2)',
      '0 4px 28px rgba(217, 119, 87, 0.4)',
      '0 4px 14px rgba(217, 119, 87, 0.2)',
    ],
    transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
  },
}

// ─── Floating animation (pricing Plus card) ─────────────────────────────────
export const floatingCard: Variants = {
  idle: {
    y: [0, -3, 0],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
}
