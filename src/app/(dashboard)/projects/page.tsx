'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Folder, ArrowRight } from 'lucide-react'
import { useProjects } from '@/hooks/useProjects'
import { GlassCard } from '@/components/shared/GlassCard'
import { LoadingSpinner } from '@/components/shared/LoadingSpinner'
import { formatDateShort } from '@/lib/utils'

export default function ProjectsPage() {
  const { projects, isLoading, createProject } = useProjects()
  const [isCreating, setIsCreating] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    
    try {
      setIsCreating(true)
      await createProject(name, description)
      setName('')
      setDescription('')
      // close modal/form or show success
    } catch (err) {
      alert('Failed to create project')
    } finally {
      setIsCreating(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" label="Loading projects..." />
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8 pb-20 md:pb-8 fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            Projects
          </h1>
          <p className="text-[var(--text-muted)] text-sm">
            Organize your UX analyses by client, brand, or product.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Create New Card */}
        <GlassCard className="p-6 h-full flex flex-col justify-between border-dashed border-2 bg-transparent hover:bg-[var(--glass-bg)] transition-colors">
          <form onSubmit={handleCreate} className="flex flex-col h-full">
            <div className="mb-4">
              <div className="w-10 h-10 rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] flex items-center justify-center mb-4">
                <Plus size={20} />
              </div>
              <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-2">Create New Project</h3>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Project Name"
                disabled={isCreating}
                className="w-full h-9 px-3 text-sm rounded-md bg-[var(--bg-overlay)] border border-[var(--border-default)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors mb-3"
              />
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional description..."
                disabled={isCreating}
                className="w-full h-16 p-3 text-sm rounded-md bg-[var(--bg-overlay)] border border-[var(--border-default)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] auto-resize transition-colors resize-none custom-scrollbar"
              />
            </div>
            <div className="mt-auto">
              <button
                type="submit"
                disabled={isCreating || !name.trim()}
                className="w-full h-9 rounded-md bg-[var(--accent-primary)] text-white text-sm font-semibold hover:bg-[var(--accent-secondary)] transition-colors disabled:opacity-50"
              >
                {isCreating ? 'Creating...' : 'Create Project'}
              </button>
            </div>
          </form>
        </GlassCard>

        {/* Existing Projects */}
        {projects.map((project, idx) => (
          <Link key={project.id} href={`/projects/${project.id}`}>
            <GlassCard animate delay={idx * 0.05} className="group p-6 h-full flex flex-col justify-between hover:border-[var(--accent-primary)]/50 transition-colors">
              <div className="mb-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--bg-elevated)] text-[var(--text-secondary)] flex items-center justify-center mb-4 group-hover:bg-[var(--accent-primary)]/10 group-hover:text-[var(--accent-primary)] transition-colors">
                  <Folder size={20} />
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] truncate" title={project.name}>
                  {project.name}
                </h3>
                {project.description && (
                  <p className="text-sm text-[var(--text-muted)] mt-1 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>Created {formatDateShort(project.created_at)}</span>
                <span className="flex items-center gap-1 group-hover:text-[var(--accent-primary)] transition-colors font-semibold">
                  Open Project <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>
    </div>
  )
}
