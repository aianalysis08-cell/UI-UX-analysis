'use client'

import { useMemo } from 'react'
import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts'
import { GlassCard } from '@/components/shared/GlassCard'
import type { CategoryScores } from '@/types/report'

interface RadarChartProps {
  categories: CategoryScores
}

export function RadarChart({ categories }: RadarChartProps) {
  const data = useMemo(() => {
    return [
      {
        subject: 'Visual',
        A: categories.visual_design,
        fullMark: 100,
      },
      {
        subject: 'Usability',
        A: categories.usability,
        fullMark: 100,
      },
      {
        subject: 'Architecture',
        A: categories.information_architecture,
        fullMark: 100,
      },
      {
        subject: 'Interaction',
        A: categories.interaction_design,
        fullMark: 100,
      },
      {
        subject: 'A11y',
        A: categories.accessibility,
        fullMark: 100,
      },
      {
        subject: 'Performance',
        A: categories.performance_perception,
        fullMark: 100,
      },
      {
        subject: 'Conversion',
        A: categories.conversion_optimization,
        fullMark: 100,
      },
    ]
  }, [categories])

  return (
    <GlassCard animate className="p-4 h-full min-h-[300px] flex flex-col pt-6">
      <h3 className="text-sm font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-2 ml-2">
        Category Breakdown
      </h3>
      <div className="flex-1 w-full min-h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsRadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
            <PolarGrid stroke="var(--border-default)" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: 'var(--text-muted)', fontSize: 11, fontWeight: 600 }}
            />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 100]}
              tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
              tickCount={5}
            />
            <Radar
              name="Score"
              dataKey="A"
              stroke="var(--accent-primary)"
              strokeWidth={2}
              fill="var(--accent-primary)"
              fillOpacity={0.2}
            />
          </RechartsRadarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
