'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import Image from 'next/image'

const testimonials = [
  {
    quote: "CritiqUX caught three critical accessibility violations in our checkout flow that our entire design team missed. It paid for itself on day one.",
    author: "Sarah Jenkins",
    role: "Lead Product Designer, FinTech Solutions",
    avatar: "S"
  },
  {
    quote: "The ability to just drop a Production URL and instantly get a prioritized list of UX debt is mind-blowing. It's like having a Senior UX Researcher instantly available.",
    author: "David Chen",
    role: "VP Product, E-commerce Plus",
    avatar: "D"
  },
  {
    quote: "I use this before every design sprint review. The fact that it understands our specific design system guidelines makes it infinitely more useful than generic AI.",
    author: "Elena Rodriguez",
    role: "Senior UX Architect, Global SaaS",
    avatar: "E"
  }
]

export function Testimonials() {
  return (
    <section className="py-24 relative z-10 w-full px-4 max-w-7xl mx-auto">
      <div className="absolute top-1/2 left-0 w-full h-[300px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight mb-4">
          Trusted by top design teams.
        </h2>
        <p className="text-[var(--text-secondary)] text-lg">
          Don't just take our word for it. Here's what the professionals say.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {testimonials.map((t, index) => (
          <motion.div
            key={t.author}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <GlassCard className="p-8 h-full flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
              <div>
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star key={star} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-[var(--text-primary)] text-lg leading-relaxed mb-8 italic">
                  "{t.quote}"
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-[var(--text-primary)]">{t.author}</h4>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-1">{t.role}</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
