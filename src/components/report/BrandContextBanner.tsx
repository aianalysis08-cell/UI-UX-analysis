'use client'

import { useState } from 'react'
import Image from 'next/image'
import { GlassCard } from '@/components/shared/GlassCard'
import type { BrandContext } from '@/types/report'

interface BrandContextBannerProps {
  brandContext: BrandContext
}

export function BrandContextBanner({ brandContext }: BrandContextBannerProps) {
  const [imageError, setImageError] = useState(false)

  // Only render if a brand was confidently detected
  if (!brandContext.detected) return null

  const {
    brand_name,
    domain,
    brand_description,
    industry,
    brand_tier,
    known_design_system,
  } = brandContext

  const fallbackInitial = brand_name ? brand_name[0].toUpperCase() : '?'

  const tierColors = {
    enterprise: 'bg-indigo-500/20 text-indigo-400',
    startup: 'bg-violet-500/20 text-violet-400',
    personal: 'bg-slate-500/20 text-slate-400',
    unknown: 'bg-gray-500/20 text-gray-400',
  }

  const tierTheme = tierColors[brand_tier] ?? tierColors.unknown

  return (
    <GlassCard animate className="py-3 px-4 mb-4">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        {/* Logo */}
        <div className="shrink-0 flex items-start sm:items-center">
          {!imageError && domain ? (
            <Image
              src={`https://logo.clearbit.com/${domain}`}
              alt={`${brand_name} logo`}
              width={40}
              height={40}
              unoptimized
              className="rounded-lg object-contain bg-white"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-lg">
              {fallbackInitial}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
          {/* Top Row: Name + Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-[var(--text-primary)]">
              {brand_name}
            </span>
            {industry && (
              <span className="px-2 py-0.5 rounded-full bg-gray-500/20 text-gray-300 text-[11px] font-medium whitespace-nowrap">
                {industry}
              </span>
            )}
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap ${tierTheme}`}>
              {brand_tier}
            </span>
          </div>

          {/* Description */}
          {brand_description && (
            <p className="text-[13px] text-[var(--text-secondary)] italic leading-snug">
              {brand_description}
            </p>
          )}

          {/* Bottom Row: Design System Scope */}
          <div className="flex items-center gap-2 mt-0.5">
            <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 text-[11px] font-semibold">
              {known_design_system ?? 'Universal UX Standards'}
            </span>
            <span className="text-[11px] text-[var(--text-muted)]">
              Scored against {known_design_system ?? 'universal UX standards'}
            </span>
          </div>
        </div>
      </div>
    </GlassCard>
  )
}
