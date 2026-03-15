'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Eye, MousePointerClick } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { LoadingSpinner } from '@/components/shared/LoadingSpinner'
import { cn } from '@/lib/utils'

interface HeatmapOverlayProps {
  imageUrl: string
}

type OverlayMode = 'attention' | 'clicks' | 'none'

export function HeatmapOverlay({ imageUrl }: HeatmapOverlayProps) {
  const [mode, setMode] = useState<OverlayMode>('none')
  const [imgLoaded, setImgLoaded] = useState(false)

  // Simulated F-pattern for attention
  const attentionRegions = [
    { top: 5, left: 5, width: 40, height: 15, intensity: 'bg-red-500/70', delay: '0s' },
    { top: 5, left: 45, width: 35, height: 10, intensity: 'bg-orange-500/60', delay: '0.2s' },
    { top: 25, left: 5, width: 30, height: 15, intensity: 'bg-orange-500/60', delay: '0.4s' },
    { top: 45, left: 5, width: 20, height: 30, intensity: 'bg-yellow-500/50', delay: '0.6s' },
  ]

  // Simulated scattered clicks
  const clickRegions = [
    { top: 8, left: 80, size: 8, intensity: 'bg-blue-500/80' },
    { top: 28, left: 12, size: 10, intensity: 'bg-cyan-500/70' },
    { top: 60, left: 15, size: 8, intensity: 'bg-blue-500/60' },
    { top: 85, left: 50, size: 12, intensity: 'bg-blue-400/80' },
  ]

  return (
    <GlassCard animate className="flex flex-col h-full overflow-hidden">
      {/* Controls */}
      <div className="flex items-center justify-between p-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] shrink-0 z-10">
        <h3 className="text-sm font-semibold text-[var(--text-primary)]">Simulated Behaviors</h3>
        <div className="flex bg-[var(--bg-elevated)] p-1 rounded-lg border border-[var(--border-default)]">
          <button
            onClick={() => setMode('none')}
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-200',
              mode === 'none' ? 'bg-[var(--glass-bg)] text-[var(--text-primary)] shadow-sm border border-[var(--border-subtle)]' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
            )}
          >
            Original
          </button>
          <button
            onClick={() => setMode('attention')}
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-1.5 transition-colors duration-200',
              mode === 'attention' ? 'bg-[var(--glass-bg)] text-[var(--text-primary)] shadow-sm border border-[var(--border-subtle)]' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
            )}
          >
            <Eye size={14} className={mode === 'attention' ? 'text-red-400' : ''} />
            Attention
          </button>
          <button
            onClick={() => setMode('clicks')}
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-1.5 transition-colors duration-200',
              mode === 'clicks' ? 'bg-[var(--glass-bg)] text-[var(--text-primary)] shadow-sm border border-[var(--border-subtle)]' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
            )}
          >
            <MousePointerClick size={14} className={mode === 'clicks' ? 'text-blue-400' : ''} />
            Clicks
          </button>
        </div>
      </div>

      {/* Image Container */}
      <div className="relative flex-1 bg-black/50 min-h-[400px] md:min-h-0 overflow-y-auto w-full custom-scrollbar">
        {!imgLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <div className="flex flex-col items-center gap-2">
              <LoadingSpinner size="md" />
              <p className="text-xs text-[var(--text-muted)]">Loading simulation assets...</p>
            </div>
          </div>
        )}
        
        <div className="relative w-full">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt="Screenshot analysis"
              width={1440}
              height={900}
              className={cn(
                "w-full h-auto object-contain transition-opacity duration-500",
                imgLoaded ? "opacity-100" : "opacity-0"
              )}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgLoaded(true)}
              unoptimized
            />
          ) : (
            <div className="p-8 text-center text-red-400">
              No image URL provided for simulation.
            </div>
          )}
          
          {/* Overlays */}
          {imgLoaded && mode === 'attention' && (
            <div className="absolute inset-0 backdrop-saturate-50 mix-blend-screen pointer-events-none transition-all duration-700">
              {attentionRegions.map((region, i) => (
                <div
                  key={i}
                  className={cn('absolute rounded-full blur-3xl heatmap-dot', region.intensity)}
                  style={{
                    top: `${region.top}%`,
                    left: `${region.left}%`,
                    width: `${region.width}%`,
                    height: `${region.height}%`,
                    animationDelay: region.delay,
                  }}
                />
              ))}
            </div>
          )}

          {imgLoaded && mode === 'clicks' && (
            <div className="absolute inset-0 bg-black/20 pointer-events-none transition-all duration-500">
              {clickRegions.map((region, i) => (
                <div
                  key={i}
                  className={cn('absolute rounded-full blur-[2px]', region.intensity)}
                  style={{
                    top: `${region.top}%`,
                    left: `${region.left}%`,
                    width: `${region.size}%`,
                    paddingBottom: `${region.size}%`,
                    boxShadow: '0 0 20px 10px rgba(59, 130, 246, 0.4)',
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </GlassCard>
  )
}
