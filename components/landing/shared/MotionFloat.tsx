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
  const floatY = -7 * intensity
  const duration = 5.2 + intensity

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      animate={{ y: [0, floatY, 0] }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        opacity: { delay, duration: 0.45, ease: 'easeOut' },
        scale: { delay, duration: 0.45, ease: 'easeOut' },
        y: {
          delay: delay + 0.12,
          duration,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      }}
    >
      {children}
    </motion.div>
  )
}
