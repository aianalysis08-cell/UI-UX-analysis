'use client'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { GlassCard } from '@/components/shared/GlassCard'
import { formatDateShort } from '@/lib/utils'
import type { ScoreHistoryPoint } from '@/types/report'

interface ScoreHistoryChartProps {
  data: ScoreHistoryPoint[]
}

export function ScoreHistoryChart({ data }: ScoreHistoryChartProps) {
  if (!data || data.length === 0) {
    return (
      <GlassCard className="p-6 h-[300px] flex items-center justify-center">
        <p className="text-[var(--text-muted)] text-sm">Not enough data to map trends.</p>
      </GlassCard>
    )
  }

  const chartData = [...data]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(point => ({
      ...point,
      formattedDate: formatDateShort(point.date)
    }))

  return (
    <GlassCard className="p-6 h-[350px] flex flex-col items-center pt-8 animate-in fade-in duration-500">
      <div className="w-full flex items-center justify-between mb-6 px-2">
        <h3 className="text-base font-semibold text-[var(--text-primary)]">Score Trajectory</h3>
        <span className="text-xs font-medium text-[var(--accent-primary)] bg-[var(--accent-primary)]/10 px-2 py-1 rounded-full">
          Last 30 Days
        </span>
      </div>

      <div className="flex-1 w-full min-h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
            <XAxis
              dataKey="formattedDate"
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              domain={[0, 100]}
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              tickCount={5}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="glass rounded-[var(--radius-md)] p-3 border-[var(--border-strong)] shadow-lg !bg-[var(--bg-elevated)]">
                      <p className="text-xs text-[var(--text-muted)] mb-1">
                        {payload[0].payload.formattedDate}
                      </p>
                      <p className="text-sm font-bold text-[var(--accent-primary)]">
                        Overall Score: {payload[0].value}
                      </p>
                    </div>
                  )
                }
                return null
              }}
            />
            <Area
              type="monotone"
              dataKey="overall_score"
              stroke="var(--accent-primary)"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#scoreGradient)"
              activeDot={{ r: 6, fill: 'var(--accent-primary)', stroke: 'var(--bg-surface)', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
