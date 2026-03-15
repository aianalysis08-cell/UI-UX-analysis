'use client'

import { motion } from 'framer-motion'
import { BrainCircuit, Fingerprint, TrendingUp, Layers } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'

const features = [
  {
    icon: BrainCircuit,
    title: 'GPT-4o Vision Engine',
    description: 'Our proprietary AI model sees your UI exactly like a rigorous human UX researcher, identifying sub-pixel spacing issues and core heuristic violations instantly.',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10'
  },
  {
    icon: Fingerprint,
    title: 'Brand-Aware Context',
    description: 'We automatically detect 12,000+ top brands. CritiqUX adapts its scoring to judge your UI against your specific design system (Material, HIG, Carbon, etc).',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10'
  },
  {
    icon: TrendingUp,
    title: 'Conversion Focused',
    description: 'Beyond just look and feel, we highlight high-impact friction points that are costing you signups, checkouts, and user retention.',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10'
  },
  {
    icon: Layers,
    title: 'Atomic Recommendations',
    description: 'Stop guessing what to fix. Get a prioritized checklist of explicit, actionable changes mapped directly to the detected issues on your screen.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10'
  }
]

export function Features() {
  return (
    <section className="py-24 relative z-10 w-full px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight mb-4">
          Intelligence beyond aesthetics.
        </h2>
        <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
          We didn't just wrap ChatGPT. We built a domain-specific analysis pipeline tailored strictly for product design, UX, and conversion optimization.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {features.map((feat, index) => (
          <motion.div
            key={feat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="h-full"
          >
            <GlassCard className="p-8 h-full hover:border-[var(--accent-primary)]/50 transition-colors duration-300">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${feat.bg} ${feat.color}`}>
                <feat.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">
                {feat.title}
              </h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {feat.description}
              </p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
