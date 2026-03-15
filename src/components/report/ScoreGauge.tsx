'use client'

import { useEffect, useState } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { GlassCard } from '@/components/shared/GlassCard'
import { getScoreColor } from '@/lib/ai/scoringEngine'

interface ScoreGaugeProps {
  score: number
  grade: string
}

export function ScoreGauge({ score, grade }: ScoreGaugeProps) {
  const [mounted, setMounted] = useState(false)
  const controls = useAnimation()

  const size = 200
  const strokeWidth = 14
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI

  useEffect(() => {
    setMounted(true)
    controls.start({
      strokeDashoffset: circumference - (score / 100) * circumference,
      transition: { duration: 1.5, ease: 'easeOut', delay: 0.2 },
    })
  }, [score, circumference, controls])

  const colorClass = getScoreColor(score)

  // Map tailwind text-color to hex for SVG stroke
  const strokeColorMap: Record<string, string> = {
    'text-emerald-400': '#34d399',
    'text-green-400': '#4ade80',
    'text-yellow-400': '#facc15',
    'text-orange-400': '#fb923c',
    'text-red-400': '#f87171',
  }

  const strokeColor = strokeColorMap[colorClass] || '#94a3b8'

  return (
    <GlassCard animate className="p-6 flex flex-col items-center justify-center relative">
      <div className="relative w-[200px] h-[200px] flex flex-col items-center justify-center">
        {/* Background Circle */}
        <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="var(--border-default)"
            strokeWidth={strokeWidth}
            className="transition-colors duration-200"
          />
        </svg>

        {/* Foreground Animated Circle */}
        {mounted && (
          <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={controls}
            />
          </svg>
        )}

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pt-2">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className={`text-6xl font-black tracking-tighter ${colorClass}`}
          >
            {score}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest mt-1"
          >
            Grade {grade}
          </motion.span>
        </div>
      </div>
    </GlassCard>
  )
}
