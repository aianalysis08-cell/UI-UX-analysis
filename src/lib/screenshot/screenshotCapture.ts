/**
 * screenshotCapture.ts
 *
 * Platform-independent screenshot capture.
 *
 * LOCAL (macOS / Windows / Linux dev):
 *   Uses the full `playwright` package which bundles its own Chromium.
 *   One-time setup: run `npx playwright install chromium` after npm install.
 *
 * PRODUCTION (Vercel / AWS Lambda / any Linux server):
 *   Uses `@sparticuz/chromium` — a pre-compiled Lambda-optimised Chromium
 *   binary that requires NO system Chrome installation whatsoever.
 */

import type { Browser } from 'playwright-core'

// ─── Environment detection ────────────────────────────────────────────────────

function isServerlessEnvironment(): boolean {
    return (
        !!process.env.VERCEL ||
        !!process.env.AWS_LAMBDA_FUNCTION_NAME ||
        !!process.env.AWS_EXECUTION_ENV ||
        (process.platform === 'linux' && process.env.NODE_ENV === 'production')
    )
}

// ─── Browser launcher ─────────────────────────────────────────────────────────

async function launchBrowser(): Promise<Browser> {
    if (isServerlessEnvironment()) {
        // SERVERLESS / LINUX PRODUCTION PATH
        // @sparticuz/chromium ships a pre-built Chromium binary — no Chrome needed
        const chromium = (await import('@sparticuz/chromium')).default
        const { chromium: playwrightChromium } = await import('playwright-core')

        return playwrightChromium.launch({
            args: [
                ...chromium.args,
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-gpu',
            ],
            executablePath: await chromium.executablePath(),
            headless: true,
        })
    }

    // LOCAL DEV PATH (macOS, Windows, Linux dev)
    // Uses playwright's own bundled Chromium — never needs system Chrome
    // One-time setup required: npx playwright install chromium
    const { chromium } = await import('playwright')

    return chromium.launch({
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
        ],
    })
}

// ─── Main capture function ────────────────────────────────────────────────────

export async function captureFullPage(
    url: string,
    viewport: 'desktop' | 'mobile' = 'desktop'
): Promise<{
    imageBase64: string
    mimeType: 'image/png'
}> {
    const viewportSize =
        viewport === 'desktop'
            ? { width: 1440, height: 900 }
            : { width: 390, height: 844 }

    let browser: Browser | null = null

    try {
        browser = await launchBrowser()

        const context = await browser.newContext({
            viewport: viewportSize,
            deviceScaleFactor: 2, // retina — sharper images = more accurate AI scoring
            userAgent:
                'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        })

        const page = await context.newPage()

        await page.goto(url, {
            waitUntil: 'load',
            timeout: 60000,
        })

        // Let fonts, images, and animations settle
        await page.waitForTimeout(2000)

        // Above-the-fold capture only — what the user actually sees on first load
        const buffer = await page.screenshot({
            type: 'png',
            clip: {
                x: 0,
                y: 0,
                width: viewportSize.width,
                height: viewportSize.height,
            },
        })

        return {
            imageBase64: Buffer.from(buffer).toString('base64'),
            mimeType: 'image/png',
        }
    } finally {
        if (browser) {
            await browser.close().catch(() => { })
        }
    }
}