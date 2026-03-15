export interface BrandContext {
  detected: boolean
  brand_name: string | null
  domain: string | null
  industry: string | null
  brand_tier: 'enterprise' | 'startup' | 'personal' | 'unknown'
  known_design_system: string | null
  design_expectations: string[]
  brand_description: string | null
}

export interface PlainSummary {
  headline: string
  what_works: string[]
  fix_these: string[]
  one_liner: string
}

export interface Issue {
  id: string
  category: string
  severity: 'critical' | 'major' | 'minor'
  title: string
  description: string
  heuristic: string
}

export interface Recommendation {
  id: string
  priority: 'high' | 'medium' | 'low'
  category: string
  title: string
  action: string
  impact: 'high' | 'medium' | 'low'
  effort: 'high' | 'medium' | 'low'
}

export interface CategoryScores {
  visual_design: number
  usability: number
  information_architecture: number
  interaction_design: number
  accessibility: number
  performance_perception: number
  conversion_optimization: number
}

export interface ScoringResult {
  overall_score: number
  grade: 'A' | 'B' | 'C' | 'D' | 'F'
}

export interface UXReport {
  id: string
  screenshot_id: string
  user_id: string
  visual_design_score: number
  usability_score: number
  information_architecture_score: number
  interaction_design_score: number
  accessibility_score: number
  performance_perception_score: number
  conversion_optimization_score: number
  overall_score: number
  grade: 'A' | 'B' | 'C' | 'D' | 'F'
  brand_context: BrandContext
  plain_summary: PlainSummary
  ai_summary: string | null
  issues: Issue[]
  recommendations: Recommendation[]
  created_at: string
  // Joined from screenshots
  screenshots?: {
    image_url: string
    source_type: 'upload' | 'url_capture'
    source_url: string | null
  }
}

export interface UXAnalysisResult {
  visual_design_score: number
  usability_score: number
  information_architecture_score: number
  interaction_design_score: number
  accessibility_score: number
  performance_perception_score: number
  conversion_optimization_score: number
  overall_score: number
  grade: 'A' | 'B' | 'C' | 'D' | 'F'
  ai_summary: string
  plain_summary: PlainSummary
  issues: Issue[]
  recommendations: Recommendation[]
  brand_context: BrandContext
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface ScoreHistoryPoint {
  date: string
  overall_score: number
  visual_design_score: number
  usability_score: number
  information_architecture_score: number
  interaction_design_score: number
  accessibility_score: number
  performance_perception_score: number
  conversion_optimization_score: number
}
