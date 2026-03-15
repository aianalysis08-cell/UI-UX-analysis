'use client'

import { useMemo } from 'react'
import { Activity, Target, AlertTriangle, TrendingUp } from 'lucide-react'
import { useReports } from '@/hooks/useReports'
import { StatsCard } from '@/components/dashboard/StatsCard'
import { ScoreHistoryChart } from '@/components/dashboard/ScoreHistoryChart'
import { RecentReports } from '@/components/dashboard/RecentReports'

export default function DashboardPage() {
  const { reports, isLoading } = useReports()

  const stats = useMemo(() => {
    if (!reports || reports.length === 0) {
      return {
        avgScore: 0,
        totalIssues: 0,
        avgImpact: 0,
        totalAnalyses: 0,
        scoreTrend: 0,
      }
    }

    const totalAnalyses = reports.length
    const avgScore = Math.round(reports.reduce((acc, r) => acc + r.overall_score, 0) / totalAnalyses)
    
    // Calculate 30-day trend if we have at least 2 reports
    let scoreTrend = 0
    if (totalAnalyses > 1) {
      const recent = [...reports].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      const latest = recent[0].overall_score
      const previous = recent[1].overall_score
      // simple percentage change
      scoreTrend = Math.round(((latest - previous) / previous) * 100)
    }

    const totalIssues = reports.reduce((acc, r) => acc + (r.issues?.length || 0), 0)
    
    const allRecs = reports.flatMap(r => r.recommendations || [])
    const avgImpact = allRecs.length > 0 
      ? Math.round(allRecs.reduce((acc, r) => {
          const impactScore = r.impact === 'high' ? 100 : r.impact === 'medium' ? 70 : 40;
          return acc + impactScore;
        }, 0) / allRecs.length)
      : 0

    return { avgScore, scoreTrend, totalIssues, avgImpact, totalAnalyses }
  }, [reports])

  const historyData = useMemo(() => {
    if (!reports) return []
    return reports.map(r => ({
      date: r.created_at,
      overall_score: r.overall_score,
      visual_design_score: r.visual_design_score,
      usability_score: r.usability_score,
      information_architecture_score: r.information_architecture_score,
      interaction_design_score: r.interaction_design_score,
      accessibility_score: r.accessibility_score,
      performance_perception_score: r.performance_perception_score,
      conversion_optimization_score: r.conversion_optimization_score,
    })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  }, [reports])

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 md:space-y-8 pb-20 md:pb-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-2 tracking-tight">
          Overview
        </h1>
        <p className="text-[var(--text-muted)] text-sm">
          Track your design system alignment and UX health metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatsCard
          title="Average UX Score"
          value={stats.avgScore || '--'}
          icon={Activity}
          trend={stats.scoreTrend}
          isLoading={isLoading}
        />
        <StatsCard
          title="Total Analyses"
          value={stats.totalAnalyses || '--'}
          icon={Target}
          isLoading={isLoading}
        />
        <StatsCard
          title="Total Issues Found"
          value={stats.totalIssues || '--'}
          icon={AlertTriangle}
          isLoading={isLoading}
        />
        <StatsCard
          title="Avg REC Impact"
          value={stats.avgImpact ? `+${stats.avgImpact}pts` : '--'}
          icon={TrendingUp}
          isLoading={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto">
        <div className="lg:col-span-2">
          <ScoreHistoryChart data={historyData} />
        </div>
        <div className="lg:col-span-1 h-[400px]">
          <RecentReports reports={reports} isLoading={isLoading} />
        </div>
      </div>
    </div>
  )
}
