'use client'

import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

interface GradientBadgeProps {
  children: React.ReactNode
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'muted'
  className?: string
}

export function GradientBadge({ children, variant = 'primary', className }: GradientBadgeProps) {
  const variants = {
    primary:
      'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20',
    success:
      'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    warning:
      'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
    danger:
      'bg-red-500/10 text-red-400 border border-red-500/20',
    muted:
      'bg-slate-500/10 text-slate-400 border border-slate-500/20',
  }

  return (
    <Badge
      variant="outline"
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider border-none',
        variants[variant],
        className
      )}
    >
      {children}
    </Badge>
  )
}
