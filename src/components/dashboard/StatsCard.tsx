'use client'

import { type LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { LoadingSpinner } from '@/components/shared/LoadingSpinner'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  trend?: number
  isLoading?: boolean
  className?: string
}

export function StatsCard({ title, value, icon: Icon, trend, isLoading, className }: StatsCardProps) {
  return (
    <GlassCard animate className={cn('p-5 flex flex-col', className)}>
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
          <Icon size={20} />
        </div>
        
        {trend !== undefined && !isLoading && (
          <div className={cn(
            'flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full',
            trend > 0 ? 'text-emerald-400 bg-emerald-500/10' : trend < 0 ? 'text-red-400 bg-red-500/10' : 'text-slate-400 bg-slate-500/10'
          )}>
            {trend > 0 ? <TrendingUp size={12} /> : trend < 0 ? <TrendingDown size={12} /> : null}
            <span>{Math.abs(trend)}%</span>
          </div>
        )}
      </div>

      <div className="mt-auto">
        <h3 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-1">{title}</h3>
        {isLoading ? (
          <div className="h-8 w-24 bg-[var(--bg-elevated)] animate-pulse rounded my-1" />
        ) : (
          <div className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {value}
          </div>
        )}
      </div>
    </GlassCard>
  )
}
