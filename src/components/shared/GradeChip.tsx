'use client'

import { cn } from '@/lib/utils'
import { getScoreColor, getScoreBgColor, getGradeScore } from '@/lib/ai/scoringEngine'
import { Badge } from '@/components/ui/badge'

interface GradeChipProps {
  grade: 'A' | 'B' | 'C' | 'D' | 'F'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function GradeChip({ grade, size = 'md', className }: GradeChipProps) {
  const score = getGradeScore(grade)

  const colorClass = getScoreColor(score)
  const bgClass = getScoreBgColor(score)

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-lg px-4 py-2',
  }

  const borderColorMap: Record<string, string> = {
    'text-emerald-400': 'border-emerald-400/40',
    'text-green-400': 'border-green-400/40',
    'text-yellow-400': 'border-yellow-400/40',
    'text-orange-400': 'border-orange-400/40',
    'text-red-400': 'border-red-400/40',
  }

  return (
    <Badge
      variant="outline"
      className={cn(
        'inline-flex items-center justify-center rounded-md font-bold border tracking-wide min-w-[32px] sm:min-w-0',
        colorClass,
        bgClass,
        borderColorMap[colorClass] ?? 'border-slate-400/40',
        sizeClasses[size],
        className
      )}
    >
      {grade}
    </Badge>
  )
}
