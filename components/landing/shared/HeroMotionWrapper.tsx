'use client'

import { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  heroHeadline,
  heroSubheadline,
  heroCTA,
  heroImage,
  ctaPulse,
  premiumEase,
} from '@/lib/motion/variants'

export function HeroHeadlineMotion({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <motion.div
      initial={prefersReducedMotion ? false : 'hidden'}
      animate="visible"
      variants={heroHeadline}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  )
}

export function HeroSubheadlineMotion({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <motion.div
      initial={prefersReducedMotion ? false : 'hidden'}
      animate="visible"
      variants={heroSubheadline}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  )
}

export function HeroCTAMotion({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <motion.div
      initial={prefersReducedMotion ? false : 'hidden'}
      animate="visible"
      variants={heroCTA}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  )
}

export function HeroCTAPulse({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <motion.div
      animate={prefersReducedMotion ? undefined : 'idle'}
      variants={ctaPulse}
      className="rounded-full"
    >
      {children}
    </motion.div>
  )
}

export function HeroTrustMotion({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: premiumEase, delay: 0.55 }}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  )
}

export function HeroSocialProofMotion({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: premiumEase, delay: 0.7 }}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  )
}

export function HeroImageMotion({ children, className }: { children: ReactNode; className?: string }) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : 'hidden'}
      animate="visible"
      variants={heroImage}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  )
}
