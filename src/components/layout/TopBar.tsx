'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, Bell } from 'lucide-react'
import { cn, getInitials } from '@/lib/utils'

interface TopBarProps {
  userName: string | null
  onMenuClick: () => void
}

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/projects': 'Projects',
  '/analyze': 'Analyze UI',
  '/reports': 'Reports',
  '/settings': 'Settings',
}

function getPageTitle(pathname: string): string {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname]
  const base = `/${pathname.split('/')[1]}`
  return PAGE_TITLES[base] ?? 'CritiqUX'
}

export function TopBar({ userName, onMenuClick }: TopBarProps) {
  const pathname = usePathname()
  const [notifOpen, setNotifOpen] = useState(false)
  const pageTitle = getPageTitle(pathname)

  return (
    <header className="flex items-center justify-between h-16 px-4 md:px-6 border-b border-[var(--border-subtle)] glass backdrop-blur-xl sticky top-0 z-10 shrink-0">
      {/* Mobile: hamburger + title */}
      <div className="flex items-center gap-3 md:hidden">
        <button
          onClick={onMenuClick}
          className="flex items-center justify-center w-11 h-11 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-bg)] transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu size={22} />
        </button>
        <span className="gradient-text font-bold text-base">CritiqUX</span>
      </div>

      {/* Desktop: page title */}
      <div className="hidden md:flex">
        <span className="text-base text-[var(--text-secondary)] font-medium">{pageTitle}</span>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* Bell icon (desktop) */}
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className={cn(
            'hidden md:flex items-center justify-center w-9 h-9 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-bg)] transition-colors',
          )}
          aria-label="Notifications"
        >
          <Bell size={18} />
        </button>

        {/* Avatar */}
        <div className="h-8 w-8 rounded-full bg-[var(--accent-primary)] flex items-center justify-center text-white text-xs font-bold cursor-default">
          {getInitials(userName)}
        </div>
      </div>
    </header>
  )
}
