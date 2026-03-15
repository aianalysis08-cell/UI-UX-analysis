'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ActivitySquare } from 'lucide-react'

export function CTA() {
  return (
    <section className="py-32 relative z-10 w-full px-4 border-t border-[var(--border-subtle)] bg-[var(--bg-base)] flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/5 to-transparent pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="max-w-4xl w-full mx-auto relative glass p-12 md:p-16 rounded-[2rem] md:rounded-[3rem] border border-[var(--border-strong)] flex flex-col items-center text-center shadow-2xl overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent-primary)] opacity-10 blur-[80px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500 opacity-10 blur-[80px] rounded-full" />

        <div className="w-16 h-16 rounded-2xl bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-default)] flex items-center justify-center mb-8 relative z-10">
          <ActivitySquare size={32} />
        </div>

        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-[var(--text-primary)] tracking-tighter mb-6 relative z-10 leading-tight">
          Ready to ship <br className="hidden sm:block" />
          perfect UX?
        </h2>
        
        <p className="text-[var(--text-secondary)] text-lg md:text-xl max-w-2xl mb-10 relative z-10 leading-relaxed">
          Join thousands of designers and product managers who use CritiqUX to automate their design audits. Get your first comprehensive report in seconds.
        </p>

        <div className="relative z-10 w-full sm:w-auto flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/register"
            className="w-full sm:w-auto h-14 px-8 rounded-full bg-[var(--text-primary)] text-[var(--bg-base)] font-bold text-lg flex items-center justify-center gap-2 hover:bg-[var(--text-secondary)] hover:scale-105 transition-all shadow-xl group"
          >
            Create Free Account
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform stroke-[3px]" />
          </Link>
          <span className="text-xs font-semibold text-[var(--text-muted)] tracking-wider block sm:inline-block mt-4 sm:mt-0 opacity-70">
            NO CREDIT CARD REQUIRED
          </span>
        </div>
      </motion.div>
    </section>
  )
}
