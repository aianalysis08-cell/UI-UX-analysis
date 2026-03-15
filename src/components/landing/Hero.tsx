'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Zap, ShieldCheck } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden w-full flex flex-col items-center justify-center text-center px-4">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] right-[10%] w-[400px] h-[400px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Pill Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--glass-bg)] border border-[var(--border-strong)] backdrop-blur-md mb-8 shadow-sm"
      >
        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[var(--accent-primary)] text-white">
          <Sparkles size={12} />
        </span>
        <span className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider pr-1">
          CritiqUX AI Engine 2.0 Live
        </span>
      </motion.div>

      {/* Main Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
        className="max-w-4xl text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-[var(--text-primary)] leading-[1.1] mb-6"
      >
        Get brutally honest UX audits{' '}
        <span className="gradient-text under-dash">in 30 seconds.</span>
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
        className="max-w-2xl text-[var(--text-secondary)] text-lg md:text-xl leading-relaxed mb-10"
      >
        Upload a screenshot or drop a URL. Our AI analyzes visual design, usability, and accessibility against universal standards and exact brand guidelines.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
        className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
      >
        <Link
          href="/register"
          className="w-full sm:w-auto h-14 px-8 rounded-full bg-[var(--accent-primary)] text-white font-semibold text-lg flex items-center justify-center gap-2 hover:bg-[var(--accent-secondary)] hover:scale-105 transition-all shadow-lg shadow-indigo-500/25 group"
        >
          Start Analyzing Free
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link
          href="/login"
          className="w-full sm:w-auto h-14 px-8 rounded-full bg-[var(--glass-bg)] border border-[var(--border-strong)] text-[var(--text-primary)] font-semibold text-lg flex items-center justify-center hover:bg-[var(--glass-hover)] transition-all"
        >
          View Demo Report
        </Link>
      </motion.div>

      {/* Trust Markers */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-16 flex flex-wrap items-center justify-center gap-8 text-[var(--text-muted)] text-sm font-medium"
      >
        <span className="flex items-center gap-2"><Zap size={16} /> Instant Results</span>
        <span className="flex items-center gap-2"><ShieldCheck size={16} /> Privacy First</span>
        <span className="flex items-center gap-2"><Sparkles size={16} /> GPT-4o Vision Powered</span>
      </motion.div>

      {/* Decorative Mockup Floating Container - abstract visualization */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
        className="w-full max-w-5xl mt-20 relative px-4"
      >
        <div className="relative w-full aspect-[16/9] rounded-2xl md:rounded-[2rem] border border-[var(--border-strong)] bg-[#0f1117] overflow-hidden shadow-2xl glass flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-transparent pointer-events-none" />
          
          {/* Abstract UI Representation */}
          <div className="w-[80%] h-[70%] border border-[var(--border-default)] rounded-xl relative p-6 flex flex-col gap-6 shadow-2xl bg-black">
            {/* Nav */}
            <div className="w-full h-8 flex items-center justify-between">
              <div className="w-24 h-6 rounded-md bg-[var(--bg-elevated)]" />
              <div className="flex gap-4">
                <div className="w-16 h-4 rounded-full bg-[var(--bg-elevated)]" />
                <div className="w-16 h-4 rounded-full bg-[var(--bg-elevated)]" />
              </div>
            </div>
            
            {/* Hero */}
            <div className="w-2/3 space-y-4">
              <div className="w-full h-12 rounded-lg bg-[var(--bg-elevated)]" />
              <div className="w-3/4 h-6 rounded-md bg-[var(--bg-elevated)]" />
              <div className="w-32 h-10 rounded-full bg-[var(--accent-primary)]/80 mt-2" />
            </div>
            
            {/* Simulated Annotations */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5, type: 'spring' }}
              className="absolute top-[20%] right-[15%] px-3 py-2 bg-emerald-500 text-white text-xs font-bold rounded-md shadow-lg"
            >
              Excellent Contrast (A)
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 border-y-8 border-y-transparent border-r-8 border-r-emerald-500 w-0 h-0" />
            </motion.div>
            
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.5, type: 'spring' }}
              className="absolute top-[60%] left-[20%] px-3 py-2 bg-red-400 text-white text-xs font-bold rounded-md shadow-lg"
            >
              CTA Too Small (Fix)
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-x-8 border-x-transparent border-b-8 border-b-red-400 w-0 h-0" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
