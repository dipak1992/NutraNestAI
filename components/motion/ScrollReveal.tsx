'use client'
import { motion } from 'framer-motion'
import styles from './reveal.module.css'
import { fadeUp, fadeIn, slideInLeft, slideInRight } from '@/lib/motion/variants'
import { ReactNode } from 'react'

type Direction = 'up' | 'fade' | 'left' | 'right'

interface ScrollRevealProps {
  children: ReactNode
  direction?: Direction
  delay?: number
  className?: string
  once?: boolean
}

const variantMap = {
  up: fadeUp,
  fade: fadeIn,
  left: slideInLeft,
  right: slideInRight,
}

export function ScrollReveal({ 
  children, 
  direction = 'up', 
  delay = 0, 
  className,
  once = true 
}: ScrollRevealProps) {
  return (
    <motion.div
      variants={variantMap[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-60px' }}
      transition={{ delay }}
      className={[styles.reveal, className].filter(Boolean).join(' ')}
    >
      {children}
    </motion.div>
  )
}
