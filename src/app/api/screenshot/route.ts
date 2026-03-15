import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { captureURL, CaptureError } from '@/lib/screenshot/captureURL'
import { uploadScreenshot } from '@/lib/storage/uploadScreenshot'
import type { Database } from '@/types/database'

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ALLOWED_MIME_TYPES = ['image/png', 'image/jpeg', 'image/webp']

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

    // Auth Guard
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const contentType = request.headers.get('content-type') || ''
    
    let buffer: Buffer
    let sourceType: 'upload' | 'url_capture'
    let sourceUrl: string | null = null

    if (contentType.includes('multipart/form-data')) {
      // File upload path
      const formData = await request.formData()
      const file = formData.get('file') as File | null

      if (!file) {
        return NextResponse.json({ error: 'No file provided', field: 'file' }, { status: 400 })
      }

      if (!ALLOWED_MIME_TYPES.includes(file.type)) {
        return NextResponse.json(
          { error: `Invalid file type. Allowed: ${ALLOWED_MIME_TYPES.join(', ')}`, field: 'file' },
          { status: 400 }
        )
      }

      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: 'File exceeds 10MB limit', field: 'file' },
          { status: 400 }
        )
      }

      const arrayBuffer = await file.arrayBuffer()
      buffer = Buffer.from(arrayBuffer)
      sourceType = 'upload'
      
    } else if (contentType.includes('application/json')) {
      // URL capture path
      const body = await request.json()
      const url = body.url

      if (!url || typeof url !== 'string') {
        return NextResponse.json({ error: 'Invalid or missing URL', field: 'url' }, { status: 400 })
      }

      try {
        const result = await captureURL(url)
        buffer = result.buffer
        sourceType = 'url_capture'
        sourceUrl = result.url
      } catch (err) {
        if (err instanceof CaptureError) {
          return NextResponse.json({ error: err.message, field: 'url' }, { status: 400 })
        }
        throw err
      }
    } else {
      return NextResponse.json(
        { error: 'Invalid Content-Type. Use multipart/form-data or application/json' },
        { status: 400 }
      )
    }

    // Upload to Supabase Storage
    const { path, publicUrl } = await uploadScreenshot(buffer, user.id)

    // Insert into DB
    const { data: screenshot, error: dbError } = await (supabase.from('screenshots') as any)
      .insert({
        user_id: user.id,
        image_url: publicUrl,
        source_type: sourceType,
        source_url: sourceUrl,
      })
      .select('id, image_url')
      .single()

    if (dbError || !screenshot) {
      throw new Error(`DB insert failed: ${dbError?.message}`)
    }

    return NextResponse.json(
      { screenshotId: (screenshot as any).id, imageUrl: (screenshot as any).image_url },
      { status: 200 }
    )
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Internal server error', reason: message }, { status: 500 })
  }
}
