'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  FolderOpen,
  ScanSearch,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { cn, getInitials } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

interface NavItem {
  href: string
  label: string
  icon: React.ElementType
}

const NAV_ITEMS: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/projects', label: 'Projects', icon: FolderOpen },
  { href: '/analyze', label: 'Analyze', icon: ScanSearch },
  { href: '/reports', label: 'Reports', icon: FileText },
  { href: '/settings', label: 'Settings', icon: Settings },
]

interface SidebarProps {
  userName: string | null
  userEmail: string | null
  mobileOpen?: boolean
  onMobileClose?: () => void
}

export function Sidebar({ userName, userEmail, mobileOpen = false, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        className="hidden md:flex flex-col h-full border-r border-[var(--border-subtle)] glass relative z-20"
        animate={{ width: collapsed ? 64 : 240 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b border-[var(--border-subtle)] shrink-0">
          <AnimatePresence mode="wait">
            {!collapsed ? (
              <motion.span
                key="full"
                className="gradient-text font-bold text-xl tracking-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                CritiqUX
              </motion.span>
            ) : (
              <motion.span
                key="icon"
                className="gradient-text font-bold text-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                C
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-2" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'group relative flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] mb-1 transition-all duration-150 min-h-[44px]',
                  active
                    ? 'bg-[var(--glass-bg)] border border-[var(--border-default)] text-[var(--text-primary)] border-l-2 border-l-[var(--accent-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[var(--glass-bg)]'
                )}
                aria-current={active ? 'page' : undefined}
              >
                <item.icon size={20} className="shrink-0" />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      className="text-sm font-medium truncate"
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Tooltip on collapsed */}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2.5 py-1.5 rounded-[var(--radius-sm)] glass text-xs text-[var(--text-primary)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </Link>
            )
          })}
        </nav>

        {/* User section */}
        <div className="px-2 pb-4 border-t border-[var(--border-subtle)] pt-4">
          <div className={cn('flex items-center gap-3 px-2 mb-3', collapsed && 'justify-center')}>
            <div className="h-8 w-8 rounded-full bg-[var(--accent-primary)] flex items-center justify-center text-white text-xs font-bold shrink-0">
              {getInitials(userName)}
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  className="overflow-hidden"
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <p className="text-sm font-medium text-[var(--text-primary)] truncate max-w-[140px]">
                    {userName ?? 'User'}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] truncate max-w-[140px]">
                    {userEmail ?? ''}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={handleSignOut}
            className={cn(
              'flex items-center gap-3 w-full px-3 py-2 rounded-[var(--radius-md)] text-[var(--text-muted)] hover:text-red-400 hover:bg-red-500/10 transition-colors duration-150 min-h-[44px]',
              collapsed && 'justify-center'
            )}
            aria-label="Sign out"
          >
            <LogOut size={18} className="shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  className="text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  Sign out
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 z-10 flex items-center justify-center w-6 h-6 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </motion.aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
            />
            {/* Drawer */}
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 w-[280px] flex flex-col bg-[#0a0d14] border-r border-[var(--border-subtle)] md:hidden"
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <div className="flex items-center h-16 px-4 border-b border-[var(--border-subtle)]">
                <span className="gradient-text font-bold text-xl">CritiqUX</span>
              </div>
              <nav className="flex-1 py-4 px-2" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onMobileClose}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] mb-1 min-h-[44px]',
                        active
                          ? 'bg-[var(--glass-bg)] border border-[var(--border-default)] text-[var(--text-primary)] border-l-2 border-l-[var(--accent-primary)]'
                          : 'text-[var(--text-muted)]'
                      )}
                    >
                      <item.icon size={20} className="shrink-0" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </Link>
                  )
                })}
              </nav>
              <div className="px-2 pb-6 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex items-center gap-3 px-2 mb-3">
                  <div className="h-8 w-8 rounded-full bg-[var(--accent-primary)] flex items-center justify-center text-white text-xs font-bold">
                    {getInitials(userName)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {userName ?? 'User'}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">{userEmail ?? ''}</p>
                  </div>
                </div>
                <button
                  onClick={() => { void handleSignOut() }}
                  className="flex items-center gap-3 w-full px-3 py-2 rounded-[var(--radius-md)] text-[var(--text-muted)] hover:text-red-400 hover:bg-red-500/10 min-h-[44px]"
                >
                  <LogOut size={18} />
                  <span className="text-sm">Sign out</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
