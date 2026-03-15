'use client'

import { useState, useEffect } from 'react'
import { User, Mail, Activity, Save } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { GlassCard } from '@/components/shared/GlassCard'
import { LoadingSpinner } from '@/components/shared/LoadingSpinner'

interface UserProfile {
  name: string
  email: string
  analyses_used: number
}

export default function SettingsPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  
  const supabase = createClient()

  useEffect(() => {
    async function loadProfile() {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return

        const { data: userData, error } = await supabase
          .from('users')
          .select('name, email, analyses_used')
          .eq('id', user.id)
          .single()

        if (error) throw error

        const data = userData as any
        setProfile({
          name: data.name || user.user_metadata.full_name || '',
          email: data.email || user.email || '',
          analyses_used: data.analyses_used || 0
        })
      } catch (err) {
        setMessage({ type: 'error', text: 'Failed to load profile data' })
      } finally {
        setIsLoading(false)
      }
    }
    
    void loadProfile()
  }, [supabase])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!profile) return

    try {
      setIsSaving(true)
      setMessage(null)

      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      const { error } = await (supabase.from('users') as any)
        .update({ name: profile.name })
        .eq('id', user.id)

      if (error) throw error

      setMessage({ type: 'success', text: 'Profile updated successfully' })
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update profile' })
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" label="Loading settings..." />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8 pb-20 md:pb-8 fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
          Settings
        </h1>
        <p className="text-[var(--text-muted)] text-sm">
          Manage your account preferences and view usage.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <GlassCard className="p-6 md:p-8">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-6">Profile Information</h2>
            
            <form onSubmit={handleSave} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2 flex items-center gap-2">
                  <User size={16} /> Full Name
                </label>
                <input
                  type="text"
                  value={profile?.name || ''}
                  onChange={(e) => setProfile(prev => prev ? { ...prev, name: e.target.value } : null)}
                  className="w-full h-11 px-4 rounded-md bg-[var(--bg-overlay)] border border-[var(--border-default)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2 flex items-center gap-2">
                  <Mail size={16} /> Email Address
                </label>
                <input
                  type="email"
                  value={profile?.email || ''}
                  disabled
                  className="w-full h-11 px-4 rounded-md bg-[var(--bg-overlay)] border border-[var(--border-default)] text-[var(--text-muted)] cursor-not-allowed opacity-70"
                />
                <p className="text-xs text-[var(--text-muted)] mt-2">Email address cannot be changed currently.</p>
              </div>

              {message && (
                <div className={`p-3 rounded-md text-sm font-medium ${message.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                  {message.text}
                </div>
              )}

              <button
                type="submit"
                disabled={isSaving || !profile?.name}
                className="h-11 px-6 rounded-md bg-[var(--accent-primary)] text-white text-sm font-semibold hover:bg-[var(--accent-secondary)] transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isSaving ? <LoadingSpinner size="sm" /> : <Save size={16} />}
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </GlassCard>
        </div>

        <div className="md:col-span-1 space-y-6">
          <GlassCard className="p-6">
            <h2 className="text-sm font-semibold text-[var(--text-secondary)] mb-4 flex items-center gap-2">
              <Activity size={16} /> Usage Metrics
            </h2>
            
            <div className="bg-[var(--bg-overlay)] border border-[var(--border-subtle)] rounded-lg p-5 text-center">
              <div className="text-3xl font-bold text-[var(--text-primary)] mb-1">
                {profile?.analyses_used || 0}
              </div>
              <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">
                Total Analyses Run
              </p>
            </div>
            
            <p className="text-xs text-[var(--text-muted)] mt-4 text-center leading-relaxed">
              You are currently on the free tier. Additional limits may apply in the future.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
