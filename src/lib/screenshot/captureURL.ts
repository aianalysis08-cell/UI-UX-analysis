import { captureFullPage } from './screenshotCapture'

export class CaptureError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'CaptureError'
  }
}

export interface CaptureResult {
  buffer: Buffer
  width: number
  height: number
  url: string
}

function normalizeUrl(url: string): string {
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`
  }
  return url
}

function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export async function captureURL(
  url: string,
  viewport: 'desktop' | 'mobile' = 'desktop'
): Promise<CaptureResult> {
  const normalizedUrl = normalizeUrl(url)

  if (!isValidUrl(normalizedUrl)) {
    throw new CaptureError(`Invalid URL: ${url}`)
  }

  const viewportSize =
    viewport === 'desktop' ? { width: 1440, height: 900 } : { width: 390, height: 844 }

  try {
    const { imageBase64 } = await captureFullPage(normalizedUrl, viewport)
    const buffer = Buffer.from(imageBase64, 'base64')

    return {
      buffer,
      width: viewportSize.width,
      height: viewportSize.height,
      url: normalizedUrl,
    }
  } catch (err) {
    if (err instanceof CaptureError) throw err
    const message = err instanceof Error ? err.message : 'Unknown capture error'
    throw new CaptureError(`Failed to capture screenshot: ${message}`)
  }
}
