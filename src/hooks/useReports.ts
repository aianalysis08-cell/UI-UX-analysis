import useSWR from 'swr'
import { createClient } from '@/lib/supabase/client'
import type { UXReport } from '@/types/report'

export function useReports(projectId?: string, limit?: number) {
  const supabase = createClient()

  const fetcher = async () => {
    let query = supabase
      .from('ux_reports')
      .select(`
        *,
        screenshots!inner (
          image_url,
          source_type,
          source_url,
          project_id
        )
      `)
      .order('created_at', { ascending: false })

    if (projectId) {
      query = query.eq('screenshots.project_id', projectId)
    }

    if (limit) {
      query = query.limit(limit)
    }

    const { data, error } = await query

    if (error) {
      throw new Error(error.message)
    }

    return (data as unknown) as (UXReport & { screenshots: { image_url: string; source_type: string; source_url: string | null; project_id: string | null } })[]
  }

  const { data, error, isLoading, mutate } = useSWR(
    ['reports', projectId, limit],
    fetcher
  )

  return {
    reports: data || [],
    isLoading,
    isError: error,
    mutate,
  }
}
