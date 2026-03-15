'use client'

import { CheckCircle, Zap, Shield, Target } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { GradientBadge } from '@/components/shared/GradientBadge'
import { cn } from '@/lib/utils'
import type { Recommendation } from '@/types/report'

interface RecommendationListProps {
  recommendations: Recommendation[]
}

const effortConfig = {
  low: {
    icon: Zap,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    badgeVariant: 'success' as const,
  },
  medium: {
    icon: Target,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    badgeVariant: 'warning' as const,
  },
  high: {
    icon: Shield,
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    badgeVariant: 'danger' as const,
  },
}

export function RecommendationList({ recommendations }: RecommendationListProps) {
  // Sort priority descending. Let's do a simple order.
  const sorted = [...recommendations].sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 }
    return (order[a.priority] ?? 99) - (order[b.priority] ?? 99)
  })

  if (recommendations.length === 0) {
    return (
      <GlassCard className="p-8 text-center" animate>
        <p className="text-[var(--text-secondary)]">No recommendations at this time.</p>
      </GlassCard>
    )
  }

  return (
    <div className="space-y-4 pb-8">
      <h3 className="text-xl font-semibold mb-4 text-[var(--text-primary)]">Actionable Recommendations</h3>
      
      {sorted.map((rec, index) => {
        const config = effortConfig[rec.effort] || effortConfig.medium
        const Icon = config.icon

        return (
          <GlassCard key={rec.id} animate delay={index * 0.1} className="relative overflow-hidden group">
            <div className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className={cn('p-1.5 rounded-lg', config.bg)}>
                    <Icon size={18} className={config.color} />
                  </div>
                  <h4 className="text-base font-semibold text-[var(--text-primary)] font-sans">
                    {rec.title}
                  </h4>
                </div>
                
                <div className="flex flex-wrap items-center gap-2">
                  <GradientBadge variant={config.badgeVariant}>
                    {rec.effort} Effort
                  </GradientBadge>
                  <GradientBadge variant={rec.impact === 'high' ? 'success' : 'muted'}>
                    {rec.impact} Impact
                  </GradientBadge>
                </div>
              </div>

              <p className="text-sm text-[var(--text-secondary)] mt-1.5 leading-relaxed max-w-3xl">
                {rec.action}
              </p>

              {/* Meta */}
              <div className="mt-4 flex items-center gap-3">
                <span className="text-xs font-medium px-2 py-1 rounded bg-[var(--bg-elevated)] border border-[var(--border-default)] text-[var(--text-muted)]">
                  {rec.category}
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  Priority: <span className={cn('font-bold', rec.priority === 'high' ? 'text-red-400' : 'text-yellow-400')}>{rec.priority}</span>
                </span>
              </div>
            </div>
          </GlassCard>
        )
      })}
    </div>
  )
}
