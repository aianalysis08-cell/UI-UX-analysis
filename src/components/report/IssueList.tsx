'use client'

import { AlertTriangle, AlertCircle, Info, Hash } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { GradientBadge } from '@/components/shared/GradientBadge'
import { cn } from '@/lib/utils'
import type { Issue } from '@/types/report'

interface IssueListProps {
  issues: Issue[]
}

const severityConfig = {
  critical: {
    icon: AlertTriangle,
    color: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/20',
    badgeVariant: 'danger' as const,
  },
  major: {
    icon: AlertCircle,
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/20',
    badgeVariant: 'warning' as const,
  },
  minor: {
    icon: Info,
    color: 'text-slate-400',
    bg: 'bg-slate-500/10',
    border: 'border-slate-500/20',
    badgeVariant: 'muted' as const,
  },
}

export function IssueList({ issues }: IssueListProps) {
  // Sort critical -> minor
  const sorted = [...issues].sort((a, b) => {
    const order = { critical: 0, major: 1, minor: 2 }
    return (order[a.severity] ?? 99) - (order[b.severity] ?? 99)
  })

  if (issues.length === 0) {
    return (
      <GlassCard className="p-8 text-center" animate>
        <p className="text-[var(--text-secondary)]">No significant issues detected. Impressive!</p>
      </GlassCard>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold mb-4 text-[var(--text-primary)]">Identified Issues</h3>
      
      {sorted.map((issue, index) => {
        const config = severityConfig[issue.severity as keyof typeof severityConfig] || severityConfig.minor
        const Icon = config.icon

        return (
          <GlassCard key={issue.id} animate delay={index * 0.1} className="relative overflow-hidden group">
            {/* Severity Accent Bar */}
            <div className={cn('absolute left-0 top-0 bottom-0 w-1', config.bg)} />
            
            <div className="p-4 sm:p-5 pl-5 sm:pl-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <Icon size={18} className={config.color} />
                  <h4 className="text-base font-semibold text-[var(--text-primary)] font-sans">
                    {issue.title}
                  </h4>
                </div>
                
                <div className="flex flex-wrap items-center gap-2">
                  <GradientBadge variant={config.badgeVariant}>
                    {issue.severity} Severity
                  </GradientBadge>
                  <GradientBadge variant="muted" className="flex items-center gap-1 normal-case font-medium text-[10px] tracking-normal">
                    <Hash size={10} className="text-slate-500" />
                    {issue.id}
                  </GradientBadge>
                </div>
              </div>

              <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed max-w-3xl">
                {issue.description}
              </p>

              {/* Tags / Meta */}
              <div className="flex items-center gap-3 mt-4">
                <span className="text-xs font-medium px-2 py-1 rounded bg-[var(--bg-elevated)] border border-[var(--border-default)] text-[var(--text-muted)]">
                  {issue.category}
                </span>
                
                <span className="text-xs text-[var(--text-muted)]">
                  Heuristic: {issue.heuristic}
                </span>
              </div>
            </div>
          </GlassCard>
        )
      })}
    </div>
  )
}
