'use client'

import { useState } from 'react'
import { Copy, CheckCircle2 } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { cn } from '@/lib/utils'
import type { PlainSummary } from '@/types/report'

interface PlainSummaryCardProps {
  summary: PlainSummary
  brandName?: string | null
}

export function PlainSummaryCard({ summary, brandName }: PlainSummaryCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      const text = `${brandName ? `Brand: ${brandName}\n\n` : ''}Summary: ${summary.one_liner}\n\nWhat Works:\n${summary.what_works?.map((w) => `- ${w}`).join('\n')}\n\nFix These:\n${summary.fix_these?.map((w) => `- ${w}`).join('\n')}`
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy', err)
    }
  }

  return (
    <GlassCard highlight animate className="p-5 md:p-6 relative group overflow-hidden">
      {/* Background flare */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent-primary)] opacity-[0.03] blur-[80px] pointer-events-none rounded-full" />

      <div className="flex items-start justify-between gap-4 mb-6">
        <h2 className="text-xl md:text-[22px] font-semibold text-[var(--text-primary)] leading-tight flex-1">
          {brandName && (
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-default)] text-[var(--accent-primary)] text-xs font-bold uppercase tracking-wider mb-2 align-middle mr-2">
              {brandName}
            </span>
          )}
          {summary.one_liner}
        </h2>
        
        <button
          onClick={handleCopy}
          className="shrink-0 flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-bg)] transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100"
          aria-label="Copy summary"
          title="Copy to clipboard"
        >
          {copied ? <CheckCircle2 size={16} className="text-emerald-400" /> : <Copy size={16} />}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        {/* What Works */}
        <div className="space-y-3 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
          <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            What Works
          </h3>
          <ul className="space-y-2">
            {summary.what_works?.map((item, i) => (
              <li key={i} className="text-[14px] text-[var(--text-secondary)] leading-relaxed flex items-start">
                <span className="mr-2.5 text-emerald-500/50 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Fix These */}
        <div className="space-y-3 p-4 rounded-xl bg-red-500/5 border border-red-500/10">
          <h3 className="text-sm font-bold text-red-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            Fix These
          </h3>
          <ul className="space-y-2">
            {summary.fix_these?.map((item, i) => (
              <li key={i} className="text-[14px] text-[var(--text-secondary)] leading-relaxed flex items-start">
                <span className="mr-2.5 text-red-500/50 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </GlassCard>
  )
}
