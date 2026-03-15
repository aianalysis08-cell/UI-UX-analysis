export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string | null
          analyses_used: number
          created_at: string
        }
        Insert: {
          id: string
          email: string
          name?: string | null
          analyses_used?: number
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string | null
          analyses_used?: number
          created_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          description?: string | null
          created_at?: string
        }
      }
      screenshots: {
        Row: {
          id: string
          project_id: string | null
          user_id: string
          image_url: string
          source_type: 'upload' | 'url_capture'
          source_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          project_id?: string | null
          user_id: string
          image_url: string
          source_type: 'upload' | 'url_capture'
          source_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          project_id?: string | null
          user_id?: string
          image_url?: string
          source_type?: 'upload' | 'url_capture'
          source_url?: string | null
          created_at?: string
        }
      }
      ux_reports: {
        Row: {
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
          brand_context: Json
          plain_summary: Json
          ai_summary: string | null
          issues: Json
          recommendations: Json
          created_at: string
        }
        Insert: {
          id?: string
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
          brand_context?: Json
          plain_summary?: Json
          ai_summary?: string | null
          issues?: Json
          recommendations?: Json
          created_at?: string
        }
        Update: {
          id?: string
          screenshot_id?: string
          user_id?: string
          visual_design_score?: number
          usability_score?: number
          information_architecture_score?: number
          interaction_design_score?: number
          accessibility_score?: number
          performance_perception_score?: number
          conversion_optimization_score?: number
          overall_score?: number
          grade?: 'A' | 'B' | 'C' | 'D' | 'F'
          brand_context?: Json
          plain_summary?: Json
          ai_summary?: string | null
          issues?: Json
          recommendations?: Json
          created_at?: string
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row']

export type UserRow = Tables<'users'>
export type ProjectRow = Tables<'projects'>
export type ScreenshotRow = Tables<'screenshots'>
export type UXReportRow = Tables<'ux_reports'>
