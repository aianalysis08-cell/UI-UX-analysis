'use client'

import Link from 'next/link'
import { ArrowRight, FileText } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { GradeChip } from '@/components/shared/GradeChip'
import { formatDateShort, extractDomain } from '@/lib/utils'
import type { UXReport } from '@/types/report'

interface RecentReportsProps {
  reports: (UXReport & { screenshots?: { source_url: string | null; image_url: string } })[]
  isLoading?: boolean
}

export function RecentReports({ reports, isLoading }: RecentReportsProps) {
  if (isLoading) {
    return (
      <GlassCard className="p-6">
        <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">Recent Analyses</h3>
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-16 w-full rounded-xl bg-[var(--bg-elevated)] animate-pulse" />
          ))}
        </div>
      </GlassCard>
    )
  }

  if (!reports || reports.length === 0) {
    return (
      <GlassCard className="p-6 h-full flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded-full bg-[var(--bg-elevated)] flex items-center justify-center mb-3">
          <FileText size={20} className="text-[var(--text-muted)]" />
        </div>
        <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1">No reports yet</h3>
        <p className="text-xs text-[var(--text-muted)] max-w-[200px]">
          Analyze your first website or screenshot to see it here.
        </p>
      </GlassCard>
    )
  }

  const recent = reports.slice(0, 5)

  return (
    <GlassCard className="p-0 overflow-hidden flex flex-col h-full fade-in-up">
      <div className="p-5 border-b border-[var(--border-subtle)] flex items-center justify-between bg-[var(--bg-surface)]">
        <h3 className="text-base font-semibold text-[var(--text-primary)]">Recent Analyses</h3>
        <Link 
          href="/reports"
          className="text-xs font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] flex items-center gap-1 transition-colors"
        >
          View All <ArrowRight size={14} />
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="divide-y divide-[var(--border-subtle)]">
          {recent.map((report) => {
            const domain = report.screenshots?.source_url 
              ? extractDomain(report.screenshots.source_url) 
              : 'Uploaded Image'
            
            const brandName = report.brand_context?.brand_name || domain

            return (
              <Link
                key={report.id}
                href={`/reports/${report.id}`}
                className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 px-5 hover:bg-[var(--glass-hover)] transition-colors gap-3"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="shrink-0">
                    <GradeChip grade={report.grade as any} size="sm" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate group-hover:text-[var(--accent-primary)] transition-colors">
                      {brandName}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] truncate flex items-center gap-2 mt-0.5">
                      <span>{formatDateShort(report.created_at)}</span>
                      <span className="w-1 h-1 rounded-full bg-[var(--text-muted)]/50" />
                      <span>Score: <span className="font-bold text-[var(--text-secondary)]">{report.overall_score}</span></span>
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                  <ArrowRight size={16} />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </GlassCard>
  )
}
