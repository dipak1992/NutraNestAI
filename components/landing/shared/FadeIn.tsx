'use client'

import { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

type Direction = 'up' | 'left' | 'right' | 'fade'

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
  const offset = getInitialOffset(direction)

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{
        opacity: 0,
        x: offset.x,
        y: offset.y,
        scale: direction === 'fade' ? 0.99 : 0.975,
        filter: 'blur(10px)',
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
      }}
      viewport={{ once, amount: 0.24, margin: '0px 0px -12% 0px' }}
      transition={{
        delay,
        duration: 0.62,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

function getInitialOffset(direction: Direction) {
  if (direction === 'left') return { x: -34, y: 0 }
  if (direction === 'right') return { x: 34, y: 0 }
  if (direction === 'fade') return { x: 0, y: 0 }
  return { x: 0, y: 30 }
}
