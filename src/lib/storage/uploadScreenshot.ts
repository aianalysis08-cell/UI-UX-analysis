import { createClient } from '@supabase/supabase-js'
import { v4 as uuidv4 } from 'uuid'

export interface UploadResult {
  path: string
  publicUrl: string
}

export async function uploadScreenshot(
  buffer: Buffer,
  userId: string,
  filename?: string
): Promise<UploadResult> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const id = filename ?? uuidv4()
  const path = `${userId}/${id}.png`

  const { error } = await supabase.storage.from('screenshots').upload(path, buffer, {
    contentType: 'image/png',
    upsert: false,
  })

  if (error) {
    throw new Error(`Storage upload failed: ${error.message}`)
  }

  const { data } = supabase.storage.from('screenshots').getPublicUrl(path)

  return {
    path,
    publicUrl: data.publicUrl,
  }
}
