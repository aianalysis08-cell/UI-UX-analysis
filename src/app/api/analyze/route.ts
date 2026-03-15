import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { z } from 'zod'
import { detectBrand } from '@/lib/ai/brandDetector'
import { analyzeUX, AnalysisError } from '@/lib/ai/analyzeUX'
import { calculateScore } from '@/lib/ai/scoringEngine'
import { getMimeType } from '@/lib/utils'
import type { Database } from '@/types/database'

// Simple in-memory rate limiting map: { userId: { count, resetAt } }
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(userId: string): boolean {
  const now = Date.now()
  const windowTime = 60 * 1000 // 1 minute
  const maxRequests = 10

  let record = rateLimitMap.get(userId)
  
  if (!record || record.resetAt < now) {
    record = { count: 1, resetAt: now + windowTime }
    rateLimitMap.set(userId, record)
    return true
  }

  if (record.count >= maxRequests) {
    return false
  }

  record.count++
  return true
}

const AnalyzeBodySchema = z.object({
  screenshotId: z.string().uuid(),
  projectId: z.string().uuid().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const supabase = createServerClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
          setAll() {},
        },
      }
    )

    // 1. Validate auth session
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Rate limiting check
    if (!checkRateLimit(user.id)) {
      return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 })
    }

    // 2. Parse + validate body
    const jsonBody = await request.json()
    const validation = AnalyzeBodySchema.safeParse(jsonBody)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request body', field: validation.error.errors[0].path.join('.') },
        { status: 400 }
      )
    }
    const { screenshotId, projectId } = validation.data

    // 3. Fetch screenshot row from DB
    const { data: screenshot, error: screenshotError } = await (supabase.from('screenshots') as any)
      .select('image_url, source_type, source_url')
      .eq('id', screenshotId)
      .eq('user_id', user.id)
      .single()

    if (screenshotError || !screenshot) {
      return NextResponse.json({ error: 'Screenshot not found' }, { status: 404 })
    }

    const imageUrl = (screenshot as any).image_url
    const sourceType = (screenshot as any).source_type
    const sourceUrl = (screenshot as any).source_url

    // 4. Download image buffer from Supabase Storage
    // Extract path from public URL
    const urlObj = new URL(imageUrl)
    const rawPath = urlObj.pathname.split('/storage/v1/object/public/screenshots/')[1]
    if (!rawPath) {
      return NextResponse.json({ error: 'Invalid image URL format' }, { status: 500 })
    }
    const filePath = decodeURIComponent(rawPath)

    const { data: fileData, error: downloadError } = await supabase.storage
      .from('screenshots')
      .download(filePath)

    if (downloadError || !fileData) {
      return NextResponse.json(
        { error: 'Failed to download screenshot', reason: downloadError?.message },
        { status: 500 }
      )
    }

    // 5. Convert buffer to base64 string
    const buffer = Buffer.from(await fileData.arrayBuffer())
    const base64 = buffer.toString('base64')

    // 6. Detect mimeType
    const mimeType = getMimeType(imageUrl)

    // 6b. Call detectBrand
    let brandContext
    try {
      brandContext = await detectBrand({
        url: sourceUrl ?? undefined,
        imageBase64: base64,
        mimeType,
      })
    } catch (err) {
      // Fallback on ANY error, never block analysis
      brandContext = {
        detected: false,
        brand_name: null,
        domain: null,
        industry: null,
        brand_tier: 'unknown' as const,
        known_design_system: null,
        design_expectations: [],
        brand_description: null,
      }
    }

    // 7. Call analyzeUX -> raw AI result
    let rawResult
    try {
      rawResult = await analyzeUX(base64, mimeType, brandContext)
    } catch (err) {
      if (err instanceof AnalysisError) {
        return NextResponse.json(
          { error: 'Analysis failed', reason: err.message, fields: err.fields },
          { status: 422 }
        )
      }
      throw err
    }

    // 8. Call calculateScore -> validated scores + grade
    const calculated = calculateScore({
      visual_design: rawResult.visual_design_score,
      usability: rawResult.usability_score,
      information_architecture: rawResult.information_architecture_score,
      interaction_design: rawResult.interaction_design_score,
      accessibility: rawResult.accessibility_score,
      performance_perception: rawResult.performance_perception_score,
      conversion_optimization: rawResult.conversion_optimization_score,
    })

    // 9. Merge recalculated values
    const finalReport = {
      ...rawResult,
      overall_score: calculated.overall_score,
      grade: calculated.grade,
    }

    // 10. Insert row into ux_reports
    const { data: insertedReport, error: insertError } = await (supabase.from('ux_reports') as any)
      .insert({
        screenshot_id: screenshotId,
        user_id: user.id,
        visual_design_score: finalReport.visual_design_score,
        usability_score: finalReport.usability_score,
        information_architecture_score: finalReport.information_architecture_score,
        interaction_design_score: finalReport.interaction_design_score,
        accessibility_score: finalReport.accessibility_score,
        performance_perception_score: finalReport.performance_perception_score,
        conversion_optimization_score: finalReport.conversion_optimization_score,
        overall_score: finalReport.overall_score,
        grade: finalReport.grade,
        brand_context: finalReport.brand_context,
        plain_summary: finalReport.plain_summary,
        ai_summary: finalReport.ai_summary,
        issues: finalReport.issues,
        recommendations: finalReport.recommendations,
      })
      .select()
      .single()

    if (insertError || !insertedReport) {
      return NextResponse.json(
        { error: 'Failed to save report', reason: insertError?.message },
        { status: 500 }
      )
    }

    // 11. Update screenshots.project_id if provided
    if (projectId) {
      await (supabase.from('screenshots') as any)
        .update({ project_id: projectId } as any)
        .eq('id', screenshotId)
    }

    // 12. Increment users.analyses_used
    const { data: userRow } = await (supabase.from('users') as any)
      .select('analyses_used')
      .eq('id', user.id)
      .single()
      
    if (userRow) {
      await (supabase.from('users') as any)
        .update({ analyses_used: ((userRow as any).analyses_used || 0) + 1 })
        .eq('id', user.id)
    }

    // 13. Return complete report object
    return NextResponse.json(
      {
        ...(insertedReport as any),
        screenshots: {
          image_url: imageUrl,
          source_type: sourceType,
          source_url: sourceUrl,
        },
      },
      { status: 200 }
    )

  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Internal server error', reason: message }, { status: 500 })
  }
}
