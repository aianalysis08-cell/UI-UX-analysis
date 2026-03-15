

import puppeteer from 'puppeteer-core'
import chromium from '@sparticuz/chromium'

export async function captureFullPage(url: string): Promise<{
    imageBase64: string
    mimeType: 'image/png'
}> {
    // Environment-aware browser launch
    const isLocal = process.env.NODE_ENV === 'development' || !process.env.AWS_EXECUTION_ENV;
    
    const launchOptions: any = {
        args: isLocal ? ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'] : chromium.args,
        headless: isLocal ? true : (chromium as any).headless ?? true,
    }

    if (isLocal) {
        // Find local Chrome on Mac/Windows/Linux
        launchOptions.channel = 'chrome'
    } else {
        launchOptions.executablePath = await chromium.executablePath()
    }

    const browser = await puppeteer.launch(launchOptions)

    try {
        const page = await browser.newPage()

        // 1440px wide — standard desktop, what Apple optimizes for
        await page.setViewport({
            width: 1440,
            height: 900,
            deviceScaleFactor: 2, // retina — GPT-4o scores higher on crisp images
        })

        await page.goto(url, {
            waitUntil: 'networkidle2', // wait for images and fonts to load
            timeout: 30000,
        })

        // Wait for fonts and LCP image to render
        await new Promise((r) => setTimeout(r, 2000))

        // Capture above-the-fold only (what a real user first sees)
        // Full page screenshots penalize sites with long/dense footers
        const screenshot = await page.screenshot({
            type: 'png',
            clip: {
                x: 0,
                y: 0,
                width: 1440,
                height: 900, // above-the-fold viewport
            },
            encoding: 'base64',
        })

        return {
            imageBase64: screenshot as string,
            mimeType: 'image/png',
        }
    } finally {
        await browser.close()
    }
}