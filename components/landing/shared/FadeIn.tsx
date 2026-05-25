'use client'

import { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

type Direction = 'up' | 'left' | 'right' | 'fade'

const directionOffset: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 34 },
  left: { x: -28 },
  right: { x: 28 },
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
  direction?: Direction
  once?: boolean
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, ...directionOffset[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: '-90px 0px -80px' }}
      transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}
