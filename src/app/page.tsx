import Link from 'next/link'
import { Hexagon } from 'lucide-react'
import { Hero } from '@/components/landing/Hero'
import { Features } from '@/components/landing/Features'
import { HowItWorks } from '@/components/landing/HowItWorks'
import { Testimonials } from '@/components/landing/Testimonials'
import { CTA } from '@/components/landing/CTA'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] flex flex-col font-sans selection:bg-[var(--accent-primary)] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-[var(--border-subtle)] h-16 md:h-20 flex items-center px-4 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between w-full">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] flex items-center justify-center text-white group-hover:bg-[var(--accent-secondary)] transition-colors shadow-md">
              <Hexagon size={18} className="fill-current" />
            </div>
            <span className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
              CritiqUX
            </span>
          </Link>
          
          <div className="flex items-center gap-4 hidden sm:flex">
            <Link 
              href="/login" 
              className="text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/register" 
              className="px-5 py-2 rounded-full bg-[var(--text-primary)] text-[var(--bg-base)] text-sm font-bold hover:bg-[var(--text-secondary)] transition-colors shadow-sm"
            >
              Get Started
            </Link>
          </div>
          
          {/* Mobile minimal nav */}
          <div className="flex sm:hidden">
            <Link 
              href="/login" 
              className="text-sm font-semibold text-[var(--accent-primary)]"
            >
              Log in
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center w-full">
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <CTA />
      </main>

      <footer className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 px-4 flex flex-col items-center">
        <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-6 opacity-60 hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-2">
            <Hexagon size={16} className="text-[var(--text-primary)] fill-current" />
            <span className="font-bold text-[var(--text-primary)] tracking-tight">CritiqUX</span>
          </div>
          <p className="text-sm font-medium text-[var(--text-muted)]">
            © {new Date().getFullYear()} CritiqUX. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm font-medium text-[var(--text-muted)]">
            <Link href="#" className="hover:text-[var(--text-primary)]">Terms</Link>
            <Link href="#" className="hover:text-[var(--text-primary)]">Privacy</Link>
            <Link href="#" className="hover:text-[var(--text-primary)]">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
