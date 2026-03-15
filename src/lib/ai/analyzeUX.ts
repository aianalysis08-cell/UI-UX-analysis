import OpenAI from 'openai'
import { z } from 'zod'
import { buildSystemPrompt } from './systemPrompt'
import type { BrandContext, UXAnalysisResult } from '@/types/report'
import { calculateScore } from './scoringEngine'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export class AnalysisError extends Error {
  constructor(
    message: string,
    public readonly fields?: string[]
  ) {
    super(message)
    this.name = 'AnalysisError'
  }
}

// ─── Zod Schemas ─────────────────────────────────────────────────────────────

const IssueSchema = z.object({
  id: z.string(),
  category: z.string(),
  severity: z.enum(['critical', 'major', 'minor']),
  title: z.string(),
  description: z.string(),
  heuristic: z.string(),
})

const RecommendationSchema = z.object({
  id: z.string(),
  priority: z.enum(['high', 'medium', 'low']),
  category: z.string(),
  title: z.string(),
  action: z.string(),
  impact: z.enum(['high', 'medium', 'low']),
  effort: z.enum(['high', 'medium', 'low']),
})

const PlainSummarySchema = z.object({
  headline: z.string(),
  what_works: z.array(z.string()),
  fix_these: z.array(z.string()),
  one_liner: z.string(),
})

const UXReportSchema = z.object({
  visual_design_score: z.number().int().min(0).max(100),
  usability_score: z.number().int().min(0).max(100),
  information_architecture_score: z.number().int().min(0).max(100),
  interaction_design_score: z.number().int().min(0).max(100),
  accessibility_score: z.number().int().min(0).max(100),
  performance_perception_score: z.number().int().min(0).max(100),
  conversion_optimization_score: z.number().int().min(0).max(100),
  overall_score: z.number().int().min(0).max(100),
  grade: z.enum(['A', 'B', 'C', 'D', 'F']),
  ai_summary: z.string(),
  plain_summary: PlainSummarySchema,
  issues: z.array(IssueSchema),
  recommendations: z.array(RecommendationSchema),
})

// ─── Observation Schema (Pass 1) ──────────────────────────────────────────────

const ObservationSchema = z.object({
  typography: z.string(),
  color_palette: z.string(),
  layout_structure: z.string(),
  cta_elements: z.array(z.string()),
  navigation: z.string(),
  content_density: z.string(),
  visible_issues: z.array(z.string()),
})

type Observations = z.infer<typeof ObservationSchema>

// ─── Core API caller ──────────────────────────────────────────────────────────

async function callOpenAI(
  systemPrompt: string,
  imageBase64: string,
  mimeType: string,
  prependMessage?: string
): Promise<string> {
  const userContent: OpenAI.Chat.ChatCompletionContentPart[] = [
    {
      type: 'image_url',
      image_url: {
        url: `data:${mimeType};base64,${imageBase64}`,
        detail: 'high',
      },
    },
    {
      type: 'text',
      text: prependMessage
        ? `${prependMessage}\n\nAnalyze this UI screenshot and return ONLY the JSON object.`
        : 'Analyze this UI screenshot and return ONLY the JSON object.',
    },
  ]

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    max_tokens: 4096,
    temperature: 0, // deterministic scoring — no random drift
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userContent },
    ],
  })

  return response.choices[0]?.message?.content ?? ''
}

// ─── Helper: strip markdown fences and parse JSON ─────────────────────────────

function cleanAndParse(raw: string): unknown {
  const cleaned = raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim()
  return JSON.parse(cleaned)
}

// ─── Pass 1: Pure observation ─────────────────────────────────────────────────

async function observeUI(
  imageBase64: string,
  mimeType: string
): Promise<Observations> {
  const observationSystemPrompt = `You are a UX researcher performing a neutral, factual observation pass.
Your ONLY job is to describe what is visibly present in the screenshot.
Do NOT score anything. Do NOT suggest improvements. Do NOT make assumptions about things not visible.
Return ONLY valid JSON with no markdown fences and no preamble.`

  const observationUserPrompt = `List factual observations about this UI screenshot.
Return this exact JSON shape:
{
  "typography": "describe font styles, sizes, and weights you can see",
  "color_palette": "list the colors visibly present",
  "layout_structure": "describe how content is arranged on the page",
  "cta_elements": ["every button and link label visible in the screenshot"],
  "navigation": "describe the navigation structure visible",
  "content_density": "sparse | medium | dense — and why",
  "visible_issues": ["only things that are clearly broken, missing, or wrong — leave empty if none"]
}`

  const raw = await callOpenAI(
    observationSystemPrompt,
    imageBase64,
    mimeType,
    observationUserPrompt
  )

  try {
    const parsed = cleanAndParse(raw)
    const result = ObservationSchema.safeParse(parsed)
    if (result.success) return result.data
    // If schema fails, return a permissive fallback so Pass 2 still runs
    return {
      typography: raw,
      color_palette: '',
      layout_structure: '',
      cta_elements: [],
      navigation: '',
      content_density: 'medium',
      visible_issues: [],
    }
  } catch {
    // JSON parse failed — use raw text as typography field so Pass 2 has something
    return {
      typography: raw,
      color_palette: '',
      layout_structure: '',
      cta_elements: [],
      navigation: '',
      content_density: 'medium',
      visible_issues: [],
    }
  }
}

// ─── Pass 2: Scoring grounded in Pass 1 observations ─────────────────────────

async function scoreUI(
  systemPrompt: string,
  imageBase64: string,
  mimeType: string,
  observations: Observations
): Promise<unknown> {
  const groundingBlock = `FACTUAL OBSERVATIONS FROM THIS SCREENSHOT (treat as ground truth):
${JSON.stringify(observations, null, 2)}

SCORING RULE: Every score and every issue you raise MUST reference a specific observation above.
If a problem is not present in the observations, do NOT deduct points for it.
If a strength is listed in the observations, it MUST positively influence the relevant score.`

  const rawContent = await callOpenAI(
    systemPrompt,
    imageBase64,
    mimeType,
    groundingBlock
  )

  try {
    return cleanAndParse(rawContent)
  } catch {
    // Retry once with an explicit correction prompt
    const retryContent = await callOpenAI(
      systemPrompt,
      imageBase64,
      mimeType,
      `${groundingBlock}\n\nYour previous response was not valid JSON. Return ONLY the JSON object with no markdown, no explanation, no preamble.`
    )

    try {
      return cleanAndParse(retryContent)
    } catch {
      throw new AnalysisError('AI returned invalid JSON after retry')
    }
  }
}

// ─── Main export ──────────────────────────────────────────────────────────────

export async function analyzeUX(
  imageBase64: string,
  mimeType: 'image/png' | 'image/jpeg' | 'image/webp',
  brandContext: BrandContext
): Promise<UXAnalysisResult> {

  // PASS 1 — observe without judgment
  const observations = await observeUI(imageBase64, mimeType)

  // PASS 2 — score grounded in observations
  const systemPrompt = buildSystemPrompt(brandContext)
  const parsed = await scoreUI(systemPrompt, imageBase64, mimeType, observations)

  // Validate schema
  const result = UXReportSchema.safeParse(parsed)
  if (!result.success) {
    const fields = result.error.issues.map((i) => i.path.join('.'))
    throw new AnalysisError(`Zod validation failed: ${result.error.message}`, fields)
  }

  // Always compute overall_score and grade from your own formula,
  // never trust the AI's self-reported values
  const { overall_score, grade } = calculateScore({
    visual_design: result.data.visual_design_score,
    usability: result.data.usability_score,
    information_architecture: result.data.information_architecture_score,
    interaction_design: result.data.interaction_design_score,
    accessibility: result.data.accessibility_score,
    performance_perception: result.data.performance_perception_score,
    conversion_optimization: result.data.conversion_optimization_score,
  })

  return {
    ...result.data,
    overall_score,
    grade,
    brand_context: brandContext,
  }
}