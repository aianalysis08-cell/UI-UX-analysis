import useSWR from 'swr'
import type { Database } from '@/types/database'

type Project = Database['public']['Tables']['projects']['Row']

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch projects')
  return res.json()
}

export function useProjects() {
  const { data, error, isLoading, mutate } = useSWR<Project[]>('/api/projects', fetcher)

  const createProject = async (name: string, description?: string) => {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description })
    })
    
    if (!res.ok) {
      const { error } = await res.json()
      throw new Error(error || 'Failed to create project')
    }
    
    void mutate()
    return res.json()
  }

  return {
    projects: data || [],
    isLoading,
    isError: error,
    mutate,
    createProject,
  }
}
