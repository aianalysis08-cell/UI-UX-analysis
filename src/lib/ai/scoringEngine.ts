import type { CategoryScores, ScoringResult } from '@/types/report'

export function calculateScore(scores: CategoryScores): ScoringResult {
  // Validate all inputs
  const scoreValues = Object.values(scores)
  for (const score of scoreValues) {
    if (!Number.isInteger(score) || score < 0 || score > 100) {
      throw new Error(`Invalid score value: ${score}. All scores must be integers between 0–100.`)
    }
  }

  const overall = Math.round(
    scores.visual_design * 0.2 +
      scores.usability * 0.2 +
      scores.information_architecture * 0.15 +
      scores.interaction_design * 0.15 +
      scores.accessibility * 0.15 +
      scores.performance_perception * 0.1 +
      scores.conversion_optimization * 0.05
  )

  const grade = getGrade(overall)

  return { overall_score: overall, grade }
}

function getGrade(score: number): 'A' | 'B' | 'C' | 'D' | 'F' {
  if (score >= 90) return 'A'
  if (score >= 75) return 'B'
  if (score >= 60) return 'C'
  if (score >= 45) return 'D'
  return 'F'
}

export function getScoreColor(score: number): string {
  if (score >= 90) return 'text-emerald-400'
  if (score >= 75) return 'text-green-400'
  if (score >= 60) return 'text-yellow-400'
  if (score >= 45) return 'text-orange-400'
  return 'text-red-400'
}

export function getScoreBgColor(score: number): string {
  if (score >= 90) return 'bg-emerald-400/20'
  if (score >= 75) return 'bg-green-400/20'
  if (score >= 60) return 'bg-yellow-400/20'
  if (score >= 45) return 'bg-orange-400/20'
  return 'bg-red-400/20'
}

export function getGradeColor(grade: string): string {
  switch (grade) {
    case 'A':
      return 'text-emerald-400'
    case 'B':
      return 'text-green-400'
    case 'C':
      return 'text-yellow-400'
    case 'D':
      return 'text-orange-400'
    case 'F':
      return 'text-red-400'
    default:
      return 'text-slate-400'
  }
}

export function getGradeScore(grade: string): number {
  switch (grade) {
    case 'A':
      return 95
    case 'B':
      return 82
    case 'C':
      return 67
    case 'D':
      return 52
    case 'F':
      return 25
    default:
      return 0
  }
}
