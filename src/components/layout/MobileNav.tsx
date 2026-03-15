'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, FolderOpen, ScanSearch, FileText, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const TABS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/projects', label: 'Projects', icon: FolderOpen },
  { href: '/analyze', label: 'Analyze', icon: ScanSearch, highlight: true },
  { href: '/reports', label: 'Reports', icon: FileText },
  { href: '/settings', label: 'Settings', icon: Settings },
]

export function MobileNav() {
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <nav
      className="block md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--border-subtle)] safe-area-bottom"
      style={{
        height: '64px',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        background: 'rgba(10, 13, 20, 0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
      aria-label="Mobile navigation"
    >
      <div className="flex items-center h-16">
        {TABS.map((tab) => {
          const active = isActive(tab.href)
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                'flex-1 flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors duration-150',
                active ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'
              )}
              aria-current={active ? 'page' : undefined}
              aria-label={tab.label}
            >
              {tab.highlight ? (
                <div
                  className={cn(
                    'flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200',
                    active ? 'bg-[var(--accent-primary)]' : 'bg-[var(--accent-primary)]/80'
                  )}
                >
                  <tab.icon size={24} className="text-white" />
                </div>
              ) : (
                <>
                  <div className="relative">
                    <tab.icon size={22} />
                    {active && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
                    )}
                  </div>
                  <span className="text-[10px] font-medium leading-none mt-0.5">{tab.label}</span>
                </>
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
