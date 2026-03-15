

import chromium from '@sparticuz/chromium'
import { chromium as playwright } from 'playwright-core'

export async function captureFullPage(url: string): Promise<{
    imageBase64: string
    mimeType: 'image/png'
}> {
    // Environment-aware browser launch
    const isLocal = process.env.NODE_ENV === 'development' || !process.env.AWS_EXECUTION_ENV;
    
    let browser: any;
    
    if (isLocal) {
        // Local: Uses Playwright's bundled browser (requires: npx playwright install chromium)
        browser = await playwright.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
        })
    } else {
        // Serverless: Uses @sparticuz/chromium
        browser = await playwright.launch({
            args: chromium.args,
            executablePath: await chromium.executablePath(),
            headless: (chromium as any).headless ?? true,
        })
    }

    try {
        const context = await browser.newContext({
            viewport: { width: 1440, height: 900 },
            deviceScaleFactor: 2, // retina
        })
        
        const page = await context.newPage()

        await page.goto(url, {
            waitUntil: 'load',
            timeout: 60000, // Increase to 60s for heavy enterprise sites
        })

        // Wait for fonts and LCP image to render
        await new Promise((r) => setTimeout(r, 2000))

        // Capture above-the-fold only (what a real user first sees)
        const buffer = await page.screenshot({
            type: 'png',
            clip: {
                x: 0,
                y: 0,
                width: 1440,
                height: 900,
            },
        })

        return {
            imageBase64: buffer.toString('base64'),
            mimeType: 'image/png',
        }
    } finally {
        await browser.close()
    }
}