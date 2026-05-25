'use client'

import { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function MotionFloat({
  children,
  className,
  intensity = 1,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  intensity?: number
  delay?: number
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn(className)}
      animate={{ y: [0, -7 * intensity, 0], rotate: [0, 0.25 * intensity, 0] }}
      transition={{
        duration: 5.2 + intensity,
        ease: 'easeInOut',
        repeat: Infinity,
        delay,
      }}
    >
      {children}
    </motion.div>
  )
}
