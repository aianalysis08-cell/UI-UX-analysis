import type { Metadata, Viewport } from 'next'
import { Inter, Outfit, Geist } from 'next/font/google'
import './globals.css'
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CritiqUX | AI-Powered UX Analysis SaaS',
  description: 'Brutally honest UX audits in 30 seconds. Analyze visual design, usability, and accessibility with GPT-4o powered intelligence.',
  keywords: ['UX Design', 'AI Audit', 'Design Heuristics', 'SaaS', 'CritiqUX', 'Product Management'],
  authors: [{ name: 'CritiqUX Team' }],
  openGraph: {
    title: 'CritiqUX | AI-Powered UX Analysis',
    description: 'Get actionable UX insights for your website or app instantly.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0c10',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={cn("dark", inter.variable, outfit.variable, "font-sans", geist.variable)}>
      <body className="antialiased bg-noise selection:bg-indigo-500/30 selection:text-indigo-200">
        <div className="fixed inset-0 bg-noise pointer-events-none opacity-[0.03] z-[9999]" />
        {children}
      </body>
    </html>
  )
}
