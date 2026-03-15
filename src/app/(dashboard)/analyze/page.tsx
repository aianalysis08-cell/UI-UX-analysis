'use client'

import { useRouter } from 'next/navigation'
import { Sparkles } from 'lucide-react'
import { AnalyzePanel } from '@/components/analyze/AnalyzePanel'
import { useAnalysisStore } from '@/store/analysisStore'

export default function AnalyzeRoute() {
  const router = useRouter()
  const selectedProjectId = useAnalysisStore((state) => state.selectedProjectId)

  const handleAnalysisComplete = (reportId: string) => {
    router.push(`/reports/${reportId}`)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 md:py-12">
      <div className="mb-10 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] text-sm font-semibold mb-3">
          <Sparkles size={16} />
          <span>AI Analysis Engine</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] tracking-tight mb-2">
          Scan & Analyze UX
        </h1>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto md:mx-0">
          Upload a screenshot or point us to a live URL. CritiqUX will evaluate visual design, usability, architecture, and more against universal standards and specific brand guidelines.
        </p>
      </div>

      <AnalyzePanel 
        projectId={selectedProjectId || undefined}
        onAnalysisComplete={handleAnalysisComplete}
      />
    </div>
  )
}
