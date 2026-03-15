'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  animate?: boolean
  highlight?: boolean
  delay?: number
}

export function GlassCard({
  children,
  className,
  onClick,
  animate = false,
  highlight = false,
  delay = 0,
}: GlassCardProps) {
  const baseClasses = cn(
    'glass glass-hover rounded-[var(--radius-lg)] overflow-hidden',
    highlight && 'border-white/20 shadow-[0_0_20px_rgba(99,102,241,0.1)]',
    onClick && 'cursor-pointer active:scale-[0.98]',
    className
  )

  if (animate) {
    return (
      <motion.div
        className={baseClasses}
        onClick={onClick}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={baseClasses} onClick={onClick}>
      {children}
    </div>
  )
}
