'use client'

import { motion } from 'framer-motion'
import { Link2, Bot, CheckCircle } from 'lucide-react'

const steps = [
  {
    icon: Link2,
    title: '1. Input Source',
    description: 'Paste a URL or upload a high-res screenshot of the view you want to audit.',
    number: '01'
  },
  {
    icon: Bot,
    title: '2. Deep Scan',
    description: 'CritiqUX evaluates 7 dimensions: Visuals, Usability, Architecture, Interaction, A11y, Performance, and Conversion.',
    number: '02'
  },
  {
    icon: CheckCircle,
    title: '3. Act & Improve',
    description: 'Receive a prioritized list of atomic recommendations. Implement them directly to boost metrics.',
    number: '03'
  }
]

export function HowItWorks() {
  return (
    <section className="py-24 relative z-10 w-full px-4 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight mb-4">
            How it works
          </h2>
          <p className="text-[var(--text-secondary)] text-lg">
            From zero to an actionable UX report in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent" />

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative flex flex-col items-center text-center px-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-[var(--glass-bg)] border-2 border-[var(--border-strong)] flex items-center justify-center text-[var(--text-primary)] shadow-xl relative z-10 mb-6">
                <step.icon size={24} className="text-[var(--accent-primary)]" />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-default)] flex items-center justify-center text-xs font-bold text-[var(--text-muted)]">
                  {step.number}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">
                {step.title}
              </h3>
              <p className="text-[var(--text-secondary)] leading-relaxed max-w-[280px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
