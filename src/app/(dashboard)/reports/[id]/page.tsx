'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft, Download, ExternalLink } from 'lucide-react'
import { useAnalysis } from '@/hooks/useAnalysis'
import { BrandContextBanner } from '@/components/report/BrandContextBanner'
import { PlainSummaryCard } from '@/components/report/PlainSummaryCard'
import { ScoreGauge } from '@/components/report/ScoreGauge'
import { RadarChart } from '@/components/report/RadarChart'
import { IssueList } from '@/components/report/IssueList'
import { RecommendationList } from '@/components/report/RecommendationList'
import { HeatmapOverlay } from '@/components/report/HeatmapOverlay'
import { UXChatPanel } from '@/components/report/UXChatPanel'
import { LoadingSpinner } from '@/components/shared/LoadingSpinner'

export default function ReportDetailPage() {
  const { id } = useParams()
  const { report, isLoading, isError } = useAnalysis(id as string)
  const [exporting, setExporting] = useState(false)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" label="Loading UX analysis..." />
      </div>
    )
  }

  if (isError || !report) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h2 className="text-xl font-bold text-red-400 mb-2">Report Not Found</h2>
        <p className="text-[var(--text-muted)] mb-6">This analysis might have been deleted or you don't have access.</p>
        <Link href="/dashboard" className="text-[var(--accent-primary)] hover:underline font-medium">
          Return to Dashboard
        </Link>
      </div>
    )
  }

  const handleExportPDF = async () => {
    try {
      setExporting(true)
      const res = await fetch(`/api/export/${report.id}`)
      if (!res.ok) throw new Error('Export failed')
      
      // trigger download
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.style.display = 'none'
      a.href = url
      a.download = `CritiqUX-${report.id.substring(0, 8)}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error('PDF Export Error', err)
      alert('Failed to generate PDF export.')
    } finally {
      setExporting(false)
    }
  }

  const brandContext = typeof report.brand_context === 'string' 
    ? JSON.parse(report.brand_context) 
    : report.brand_context

  const plainSummary = typeof report.plain_summary === 'string'
    ? JSON.parse(report.plain_summary)
    : report.plain_summary

  const issues = typeof report.issues === 'string' ? JSON.parse(report.issues) : report.issues
  const recommendations = typeof report.recommendations === 'string' ? JSON.parse(report.recommendations) : report.recommendations

  const categories = {
    visual_design: report.visual_design_score,
    usability: report.usability_score,
    information_architecture: report.information_architecture_score,
    interaction_design: report.interaction_design_score,
    accessibility: report.accessibility_score,
    performance_perception: report.performance_perception_score,
    conversion_optimization: report.conversion_optimization_score,
  }

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-6 xl:p-8 space-y-6 pb-24 md:pb-12 fade-in">
      {/* Header Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 sticky top-0 bg-[var(--bg-base)]/80 backdrop-blur-md z-30 py-4 -mx-4 px-4 lg:-mx-6 lg:px-6 xl:-mx-8 xl:px-8 border-b border-[var(--border-subtle)] md:border-none md:static md:bg-transparent md:backdrop-blur-none md:p-0">
        <Link 
          href="/dashboard"
          className="flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ArrowLeft size={16} /> Dashboard
        </Link>

        <div className="flex items-center gap-3">
          {report.screenshots?.source_url && (
            <a 
              href={report.screenshots.source_url}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 text-sm font-semibold rounded-md border border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--glass-hover)] transition-colors flex items-center gap-2"
            >
              <ExternalLink size={14} /> Visit URL
            </a>
          )}
          <button
            onClick={handleExportPDF}
            disabled={exporting}
            className="px-4 py-2 text-sm font-semibold rounded-md bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-secondary)] transition-colors disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-indigo-500/20"
          >
            {exporting ? <LoadingSpinner size="sm" /> : <Download size={16} />}
            {exporting ? 'Generating...' : 'Export PDF'}
          </button>
        </div>
      </div>

      {brandContext && brandContext.detected && (
        <BrandContextBanner brandContext={brandContext} />
      )}

      {/* Hero Summary Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <PlainSummaryCard 
            summary={plainSummary}
            brandName={brandContext?.detected ? brandContext.brand_name : null}
          />
        </div>
        <div className="lg:col-span-4 flex">
          <div className="w-full flex-1">
            <ScoreGauge score={report.overall_score} grade={report.grade} />
          </div>
        </div>
      </div>

      {/* Visual Analysis Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="h-[400px] xl:h-[500px]">
          <RadarChart categories={categories} />
        </div>
        <div className="h-[400px] xl:h-[500px]">
          <HeatmapOverlay imageUrl={report.screenshots?.image_url ?? ''} />
        </div>
      </div>

      {/* Deep Dive Actionable Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 xl:col-span-8 space-y-8">
          <IssueList issues={issues} />
          <RecommendationList recommendations={recommendations} />
        </div>
        
        {/* Sticky Chat Panel */}
        <div className="lg:col-span-5 xl:col-span-4 sticky top-[100px]">
          <UXChatPanel reportId={report.id} />
        </div>
      </div>
    </div>
  )
}
