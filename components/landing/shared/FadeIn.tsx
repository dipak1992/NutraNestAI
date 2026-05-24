'use client'

import { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { premiumEase } from '@/lib/motion/variants'

type FadeDirection = 'up' | 'left' | 'right' | 'fade'

const directionOffset: Record<FadeDirection, { x?: number; y?: number }> = {
  up: { y: 40 },
  left: { x: -32 },
  right: { x: 32 },
  fade: {},
}

export function FadeIn({
  children,
  delay = 0,
  className,
  direction = 'up',
  once = true,
}: {
  children: ReactNode
  delay?: number
  className?: string
  direction?: FadeDirection
  once?: boolean
}) {
  const prefersReducedMotion = useReducedMotion()
  const offset = directionOffset[direction]

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.6, ease: premiumEase, delay }}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  )
}
