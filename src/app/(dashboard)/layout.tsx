'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from '@/components/layout/Sidebar'
import { TopBar } from '@/components/layout/TopBar'
import { MobileNav } from '@/components/layout/MobileNav'
import { createClient } from '@/lib/supabase/client'
import { LoadingSpinner } from '@/components/shared/LoadingSpinner'

interface UserState {
  name: string | null
  email: string | null
  id: string | null
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [user, setUser] = useState<UserState | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function loadUser() {
      try {
        const { data: { user: authUser } } = await supabase.auth.getUser()
        
        if (!authUser) {
          setLoading(false)
          return
        }

        const { data: profile } = await supabase
          .from('users')
          .select('name, email')
          .eq('id', authUser.id)
          .single()

        setUser({
          name: (profile as any)?.name ?? authUser.user_metadata.full_name ?? 'User',
          email: (profile as any)?.email ?? authUser.email ?? null,
          id: authUser.id,
        })
      } catch (err) {
        // Suppress errors during load
      } finally {
        setLoading(false)
      }
    }

    void loadUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setUser(null)
      } else if (session.user.id !== user?.id) {
        void loadUser()
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [supabase, user?.id])

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[var(--bg-base)]">
        <LoadingSpinner size="lg" label="Loading workspace..." />
      </div>
    )
  }

  return (
    <div className="h-screen w-full flex overflow-hidden bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Sidebar for Desktop & Mobile Overlay */}
      <Sidebar
        userName={user?.name ?? null}
        userEmail={user?.email ?? null}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col h-full min-w-0">
        {/* TopBar for Mobile hamburger & Desktop title */}
        <TopBar
          userName={user?.name ?? null}
          onMenuClick={() => setMobileMenuOpen(true)}
        />

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-auto pb-16 md:pb-0 relative scroll-smooth bg-[var(--bg-base)]">
          {children}
        </main>
      </div>

      {/* Sticky Bottom Nav for Mobile */}
      <MobileNav />
    </div>
  )
}
