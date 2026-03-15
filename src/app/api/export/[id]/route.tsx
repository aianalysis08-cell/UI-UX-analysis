import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { renderToBuffer } from '@react-pdf/renderer'
import { GenerateReport } from '@/lib/pdf/generateReport'
import type { Database } from '@/types/database'
import type { UXReport } from '@/types/report'

// Force v2 re-re-compile to settle Turbopack issues
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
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

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: report, error } = await supabase
      .from('ux_reports')
      .select(`
        *,
        screenshots (
          image_url,
          source_type,
          source_url
        )
      `)
      .eq('id', id)
      .eq('user_id', user.id)
      .single()

    if (error || !report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 })
    }

    // Use renderToBuffer for better stability in Route Handlers
    const buffer = await renderToBuffer(<GenerateReport report={report as unknown as UXReport} />)

    return new Response(buffer as any, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="critiqux-${(report as any).id}.pdf"`,
      },
    })
  } catch (error) {
    console.error('PDF Export Error:', error)
    const message = error instanceof Error ? error.message : 'Unknown PDF error'
    return NextResponse.json({ error: 'Internal server error', reason: message }, { status: 500 })
  }
}
