'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Plus } from 'lucide-react'
import { useReports } from '@/hooks/useReports'
import { useProjects } from '@/hooks/useProjects'
import { GlassCard } from '@/components/shared/GlassCard'
import { GradeChip } from '@/components/shared/GradeChip'
import { LoadingSpinner } from '@/components/shared/LoadingSpinner'
import { formatDateShort, extractDomain } from '@/lib/utils'
import { useAnalysisStore } from '@/store/analysisStore'

export default function ProjectDetailPage() {
  const { id } = useParams()
  const projectId = id as string
  
  const { reports, isLoading: reportsLoading } = useReports(projectId)
  const { projects, isLoading: projectsLoading } = useProjects()
  
  // Set global store project ID for the Analyze button
  const setSelectedProject = useAnalysisStore(state => state.setSelectedProject)
  
  const project = projects?.find(p => p.id === projectId)
  const isLoading = reportsLoading || projectsLoading

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" label="Loading project..." />
      </div>
    )
  }

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">Project Not Found</h2>
        <Link href="/projects" className="text-[var(--accent-primary)] hover:underline font-medium">
          Return to Projects
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8 pb-20 md:pb-8 fade-in flex flex-col items-center">
      <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <Link 
            href="/projects"
            className="flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors mb-3"
          >
            <ArrowLeft size={16} /> Back to Projects
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            {project.name}
          </h1>
          {project.description && (
            <p className="text-[var(--text-muted)] text-sm mt-1 max-w-2xl">
              {project.description}
            </p>
          )}
        </div>

        <Link
          href="/analyze"
          onClick={() => setSelectedProject(projectId)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[var(--accent-primary)] text-white text-sm font-semibold rounded-md hover:bg-[var(--accent-secondary)] transition-colors shadow-lg shadow-indigo-500/20"
        >
          <Plus size={16} />
          New Analysis in Project
        </Link>
      </div>

      {!reports || reports.length === 0 ? (
        <GlassCard className="w-full p-12 text-center flex flex-col items-center justify-center">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">No analyses yet</h3>
          <p className="text-[var(--text-secondary)] mb-6 max-w-sm">
            You haven't added any UX reports to this project.
          </p>
          <Link
            href="/analyze"
            onClick={() => setSelectedProject(projectId)}
            className="px-6 py-2 bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] text-sm font-semibold rounded-md hover:bg-[var(--glass-hover)] transition-colors"
          >
            Start Analyzing
          </Link>
        </GlassCard>
      ) : (
        <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {reports.map((report, index) => {
            const domain = report.screenshots?.source_url
              ? extractDomain(report.screenshots.source_url)
              : 'Uploaded Image'
            const brandName = report.brand_context?.brand_name || domain

            return (
              <Link key={report.id} href={`/reports/${report.id}`}>
                <GlassCard animate delay={index * 0.05} className="group p-5 h-full flex flex-col justify-between hover:border-[var(--accent-primary)]/50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex flex-col gap-1 pr-4">
                      <h3 className="text-base font-bold text-[var(--text-primary)] truncate" title={brandName}>
                        {brandName}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] truncate">
                        {report.screenshots?.source_url || 'Static image'}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <GradeChip grade={report.grade as any} size="sm" />
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
                    <span>{formatDateShort(report.created_at)}</span>
                    <span className="font-semibold text-[var(--text-secondary)]">Score: {report.overall_score}</span>
                  </div>
                </GlassCard>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
