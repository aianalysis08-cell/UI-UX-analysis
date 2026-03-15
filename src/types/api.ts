import type { BrandContext, Issue, Recommendation, PlainSummary, UXReport } from './report'

export interface AnalyzeRequestBody {
  screenshotId: string
  projectId?: string
}

export interface AnalyzeResponse {
  report: UXReport
}

export interface ScreenshotUploadResponse {
  screenshotId: string
  imageUrl: string
}

export interface ProjectCreateBody {
  name: string
  description?: string
}

export interface ChatRequestBody {
  message: string
  history: Array<{ role: 'user' | 'assistant'; content: string }>
}

export interface ApiError {
  error: string
  field?: string
  reason?: string
}

export type ApiResponse<T> = T | ApiError

export interface DashboardStats {
  totalAnalyses: number
  avgScore: number
  projectCount: number
  lastAnalysis: string | null
}

// Re-exports for convenience
export type { BrandContext, Issue, Recommendation, PlainSummary, UXReport }
