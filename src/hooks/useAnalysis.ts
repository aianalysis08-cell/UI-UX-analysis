import useSWR from 'swr'
import type { UXReport } from '@/types/report'

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || 'Failed to fetch analysis')
  }
  return res.json()
}

export function useAnalysis(id: string | null) {
  const { data, error, isLoading, mutate } = useSWR<
    UXReport & { screenshots?: { source_url: string | null; image_url: string } }
  >(id ? `/api/report/${id}` : null, fetcher)

  return {
    report: data,
    isLoading,
    isError: error,
    mutate,
  }
}
