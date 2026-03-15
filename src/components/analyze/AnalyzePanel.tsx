'use client'

import { useState } from 'react'
import { MonitorUp, Link as LinkIcon, AlertCircle } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { DropzoneUploader } from './DropzoneUploader'
import { URLInput } from './URLInput'
import { LoadingSpinner } from '@/components/shared/LoadingSpinner'
import { cn } from '@/lib/utils'

interface AnalyzePanelProps {
  projectId?: string
  onAnalysisStart?: () => void
  onAnalysisComplete: (reportId: string) => void
}

type TabState = 'upload' | 'url'
type ProcessState = 'idle' | 'uploading' | 'capturing' | 'analyzing' | 'error'

export function AnalyzePanel({ projectId, onAnalysisStart, onAnalysisComplete }: AnalyzePanelProps) {
  const [activeTab, setActiveTab] = useState<TabState>('upload')
  const [processState, setProcessState] = useState<ProcessState>('idle')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const isLoading = processState === 'uploading' || processState === 'capturing' || processState === 'analyzing'

  // Standard generic fetch handler for the screenshot and analyze APIs
  const processAnalysis = async (screenshotId: string) => {
    try {
      setProcessState('analyzing')
      
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ screenshotId, projectId }),
      })

      const data = await res.json()
      
      if (!res.ok) {
        throw new Error(data.error || data.reason || 'Failed to analyze UX')
      }

      setProcessState('idle')
      onAnalysisComplete(data.id)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Analysis failed unexpectedly')
      setProcessState('error')
    }
  }

  const handleFileSelect = async (file: File) => {
    try {
      setProcessState('uploading')
      setErrorMsg(null)
      onAnalysisStart?.()

      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/screenshot', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed to upload image')

      await processAnalysis(data.screenshotId)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed')
      setProcessState('error')
    }
  }

  const handleUrlSubmit = async (url: string) => {
    try {
      setProcessState('capturing')
      setErrorMsg(null)
      onAnalysisStart?.()

      const res = await fetch('/api/screenshot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed to capture URL')

      await processAnalysis(data.screenshotId)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Capture failed')
      setProcessState('error')
    }
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Tabs */}
      <div className="flex p-1 mb-6 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-default)] w-max mx-auto md:mx-0">
        <button
          onClick={() => !isLoading && setActiveTab('upload')}
          disabled={isLoading}
          className={cn(
            'flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-semibold transition-all duration-200',
            activeTab === 'upload'
              ? 'bg-[var(--glass-bg)] text-[var(--text-primary)] shadow-sm border border-[var(--border-subtle)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[var(--glass-hover)]',
            isLoading && 'opacity-50 cursor-not-allowed'
          )}
        >
          <MonitorUp size={16} />
          Upload Image
        </button>
        <button
          onClick={() => !isLoading && setActiveTab('url')}
          disabled={isLoading}
          className={cn(
            'flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-semibold transition-all duration-200',
            activeTab === 'url'
              ? 'bg-[var(--glass-bg)] text-[var(--text-primary)] shadow-sm border border-[var(--border-subtle)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[var(--glass-hover)]',
            isLoading && 'opacity-50 cursor-not-allowed'
          )}
        >
          <LinkIcon size={16} />
          Scan URL
        </button>
      </div>

      {/* Main Panel Area */}
      <GlassCard className="p-6 md:p-8 min-h-[340px] flex flex-col items-center justify-center relative overflow-hidden transition-all duration-300">
        
        {/* State: Idle / Input */}
        <div
          className={cn(
            'w-full max-w-xl transition-all duration-500 absolute inset-0 flex flex-col items-center justify-center p-6 md:p-8',
            !isLoading ? 'opacity-100 translate-y-0 relative' : 'opacity-0 translate-y-4 pointer-events-none'
          )}
        >
          {activeTab === 'upload' ? (
            <DropzoneUploader onFileSelect={handleFileSelect} isLoading={false} />
          ) : (
            <div className="w-full text-center">
              <h3 className="text-xl font-semibold mb-6">Analyze any live website</h3>
              <URLInput onUrlSubmit={handleUrlSubmit} isLoading={false} />
            </div>
          )}
        </div>

        {/* State: Loading */}
        <div
          className={cn(
            'w-full flex flex-col items-center justify-center transition-all duration-500 absolute inset-0',
            isLoading ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 pointer-events-none -z-10'
          )}
        >
          <LoadingSpinner size="lg" />
          <h3 className="text-lg font-semibold mt-6 mb-2 text-[var(--text-primary)]">
            {processState === 'uploading' && 'Uploading screenshot...'}
            {processState === 'capturing' && 'Capturing full page viewport...'}
            {processState === 'analyzing' && 'AI is analyzing UX metrics...'}
          </h3>
          <p className="text-sm text-[var(--text-muted)] max-w-sm text-center">
            {processState === 'analyzing'
              ? 'Detecting brand, calculating heuristics, and generating recommendations. This usually takes 15-30 seconds.'
              : 'Please wait a moment while we process your request.'}
          </p>
        </div>

      </GlassCard>

      {/* State: Error */}
      {processState === 'error' && errorMsg && (
        <div className="mt-4 p-4 rounded-[var(--radius-md)] bg-red-500/10 border border-red-500/20 flex flex-col sm:flex-row items-center sm:items-start gap-3 animate-in slide-in-from-top-2">
          <AlertCircle className="text-red-400 shrink-0 mt-0.5" />
          <div className="text-center sm:text-left">
            <h4 className="text-sm font-semibold text-red-400 mb-1">Analysis Failed</h4>
            <p className="text-sm text-red-300/80">{errorMsg}</p>
          </div>
          <button 
            onClick={() => { setProcessState('idle'); setErrorMsg(null); }}
            className="sm:ml-auto px-4 py-1.5 text-xs font-semibold rounded bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-colors"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  )
}
