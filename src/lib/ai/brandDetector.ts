import OpenAI from 'openai'
import { z } from 'zod'
import type { BrandContext } from '@/types/report'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

const FALLBACK: BrandContext = {
  detected: false,
  brand_name: null,
  domain: null,
  industry: null,
  brand_tier: 'unknown',
  known_design_system: null,
  design_expectations: [],
  brand_description: null,
}

type KnownBrandEntry = Omit<BrandContext, 'detected' | 'domain'>

const KNOWN_BRANDS = new Map<string, KnownBrandEntry>([
  [
    'apple.com',
    {
      brand_name: 'Apple',
      industry: 'Consumer Electronics & Software',
      brand_tier: 'enterprise',
      known_design_system: 'Apple Human Interface Guidelines (HIG)',
      design_expectations: [
        'Minimalism — maximum content, minimum UI chrome',
        'SF Pro typography system — precise size hierarchy',
        'Generous whitespace — content must breathe',
        'Depth and materials — layered translucent surfaces',
        'Consistent 44pt touch targets on all interactive elements',
        'Animations must feel physical — spring-based, not linear',
      ],
      brand_description:
        'Apple designs premium consumer hardware and software with industry-defining minimalist aesthetics.',
    },
  ],
  [
    'google.com',
    {
      brand_name: 'Google',
      industry: 'Technology / Search / Productivity',
      brand_tier: 'enterprise',
      known_design_system: 'Material Design 3',
      design_expectations: [
        'Material You — dynamic color theming from user wallpaper',
        'Expressive typography — Google Sans / Product Sans hierarchy',
        'Rounded shapes — containers use 12–28dp corner radius',
        'Elevation via tonal color fills, not drop shadows',
        'FAB (Floating Action Button) for the single primary action',
      ],
      brand_description:
        'Google builds global-scale products following Material Design 3 with an emphasis on accessibility and adaptive layouts.',
    },
  ],
  [
    'gmail.com',
    {
      brand_name: 'Google',
      industry: 'Technology / Search / Productivity',
      brand_tier: 'enterprise',
      known_design_system: 'Material Design 3',
      design_expectations: [
        'Material You — dynamic color theming from user wallpaper',
        'Expressive typography — Google Sans / Product Sans hierarchy',
        'Rounded shapes — containers use 12–28dp corner radius',
        'Elevation via tonal color fills, not drop shadows',
        'FAB (Floating Action Button) for the single primary action',
      ],
      brand_description:
        'Google builds global-scale products following Material Design 3 with an emphasis on accessibility and adaptive layouts.',
    },
  ],
  [
    'docs.google.com',
    {
      brand_name: 'Google',
      industry: 'Technology / Search / Productivity',
      brand_tier: 'enterprise',
      known_design_system: 'Material Design 3',
      design_expectations: [
        'Material You — dynamic color theming from user wallpaper',
        'Expressive typography — Google Sans / Product Sans hierarchy',
        'Rounded shapes — containers use 12–28dp corner radius',
        'Elevation via tonal color fills, not drop shadows',
        'FAB (Floating Action Button) for the single primary action',
      ],
      brand_description:
        'Google builds global-scale products following Material Design 3 with an emphasis on accessibility and adaptive layouts.',
    },
  ],
  [
    'drive.google.com',
    {
      brand_name: 'Google',
      industry: 'Technology / Search / Productivity',
      brand_tier: 'enterprise',
      known_design_system: 'Material Design 3',
      design_expectations: [
        'Material You — dynamic color theming from user wallpaper',
        'Expressive typography — Google Sans / Product Sans hierarchy',
        'Rounded shapes — containers use 12–28dp corner radius',
        'Elevation via tonal color fills, not drop shadows',
        'FAB (Floating Action Button) for the single primary action',
      ],
      brand_description:
        'Google builds global-scale products following Material Design 3 with an emphasis on accessibility and adaptive layouts.',
    },
  ],
  [
    'meet.google.com',
    {
      brand_name: 'Google',
      industry: 'Technology / Search / Productivity',
      brand_tier: 'enterprise',
      known_design_system: 'Material Design 3',
      design_expectations: [
        'Material You — dynamic color theming from user wallpaper',
        'Expressive typography — Google Sans / Product Sans hierarchy',
        'Rounded shapes — containers use 12–28dp corner radius',
        'Elevation via tonal color fills, not drop shadows',
        'FAB (Floating Action Button) for the single primary action',
      ],
      brand_description:
        'Google builds global-scale products following Material Design 3 with an emphasis on accessibility and adaptive layouts.',
    },
  ],
  [
    'stripe.com',
    {
      brand_name: 'Stripe',
      industry: 'FinTech / Payments',
      brand_tier: 'enterprise',
      known_design_system: 'Stripe Design System',
      design_expectations: [
        'Developer-first clarity — every element serves a function',
        'Subtle card shadows for depth on product UI',
        'Crisp monospace font for code snippets and IDs',
        'Purple (#635BFF) used sparingly as the sole brand accent',
        'Dense information layout is acceptable — data-heavy audience',
      ],
      brand_description:
        'Stripe is a developer-focused payments platform known for technically dense, polished UI.',
    },
  ],
  [
    'airbnb.com',
    {
      brand_name: 'Airbnb',
      industry: 'Travel / Marketplace',
      brand_tier: 'enterprise',
      known_design_system: 'Airbnb Design Language System (DLS)',
      design_expectations: [
        'Warm, human photography as the primary visual element',
        'Rausch (coral #FF5A5F) and Babu (teal) brand colors — used precisely',
        'Large search bar is the hero interaction on every page',
        'Card-based listings with consistent 3:2 image aspect ratios',
        'Trust signals (ratings, reviews, Superhost badge) must be prominent',
      ],
      brand_description:
        'Airbnb is a global marketplace for short-term accommodation with warm, human-centred design.',
    },
  ],
  [
    'netflix.com',
    {
      brand_name: 'Netflix',
      industry: 'Entertainment / Streaming',
      brand_tier: 'enterprise',
      known_design_system: 'Netflix Design System',
      design_expectations: [
        'Dark-first — a light mode is never expected',
        'Red (#E50914) is the sole brand accent — no competing colors',
        'Horizontal scroll rows for content discovery',
        'Large poster art dominates — UI chrome recedes behind content',
        'Progressive disclosure — hover or focus reveals metadata',
      ],
      brand_description:
        'Netflix is a global streaming platform with a content-first, dark-mode-native visual system.',
    },
  ],
  [
    'notion.so',
    {
      brand_name: 'Notion',
      industry: 'Productivity / SaaS',
      brand_tier: 'startup',
      known_design_system: 'Notion Design System',
      design_expectations: [
        'Block-based editing — UI must never interrupt the writing flow',
        'Neutral palette — cream, black, blue-grey only',
        'Minimal chrome — toolbar appears on text selection only',
        'Page-like feel — full-width content, no modal-heavy flows',
      ],
      brand_description:
        'Notion is an all-in-one workspace tool with a document-first, minimalist interface.',
    },
  ],
  [
    'figma.com',
    {
      brand_name: 'Figma',
      industry: 'Design Tools / SaaS',
      brand_tier: 'enterprise',
      known_design_system: 'Figma Design System',
      design_expectations: [
        'Canvas-native — infinite canvas with floating tool panels',
        'Dense, compact inspector panels — designers expect information density',
        'Purple accent (#7C3AED) used for selection states and brand',
        'Real-time collaboration cursors and indicators always visible',
      ],
      brand_description:
        'Figma is a collaborative design tool with a canvas-based interface optimized for design workflows.',
    },
  ],
  [
    'twitter.com',
    {
      brand_name: 'X (Twitter)',
      industry: 'Social Media',
      brand_tier: 'enterprise',
      known_design_system: 'X Design System',
      design_expectations: [
        'Timeline as the primary interaction — infinite scroll expected',
        'Character-constrained content — information density is normal',
        'Dark and light mode parity — both must be fully supported',
        'Engagement metrics (likes, reposts, views) always visible',
      ],
      brand_description:
        'X (formerly Twitter) is a social media platform with a timeline-first, high-density content feed.',
    },
  ],
  [
    'x.com',
    {
      brand_name: 'X (Twitter)',
      industry: 'Social Media',
      brand_tier: 'enterprise',
      known_design_system: 'X Design System',
      design_expectations: [
        'Timeline as the primary interaction — infinite scroll expected',
        'Character-constrained content — information density is normal',
        'Dark and light mode parity — both must be fully supported',
        'Engagement metrics (likes, reposts, views) always visible',
      ],
      brand_description:
        'X (formerly Twitter) is a social media platform with a timeline-first, high-density content feed.',
    },
  ],
  [
    'amazon.com',
    {
      brand_name: 'Amazon',
      industry: 'E-commerce / Cloud',
      brand_tier: 'enterprise',
      known_design_system: 'Amazon Design System',
      design_expectations: [
        'Conversion-optimized — every element nudges toward purchase',
        'High information density is intentional — not a design flaw',
        'Trust signals must be prominent: star ratings, Prime badge, secure checkout lock',
        'Orange CTAs (#FF9900) are the primary action color system-wide',
        'Breadcrumb navigation is critical for category depth',
      ],
      brand_description:
        "Amazon is the world's largest e-commerce platform with a conversion-first, high-density interface.",
    },
  ],
  [
    'microsoft.com',
    {
      brand_name: 'Microsoft',
      industry: 'Enterprise Software / Cloud',
      brand_tier: 'enterprise',
      known_design_system: 'Microsoft Fluent Design System',
      design_expectations: [
        'Fluent UI — acrylic blur, reveal lighting, depth layers',
        'Segoe UI typography system — consistent across all surfaces',
        'Blue (#0078D4) as the primary brand and action color',
        'Accessibility-first — WCAG AA minimum, AAA preferred',
        'Responsive across all device sizes and input modes',
      ],
      brand_description:
        'Microsoft builds enterprise productivity and cloud software following the Fluent Design System.',
    },
  ],
  [
    'office.com',
    {
      brand_name: 'Microsoft',
      industry: 'Enterprise Software / Cloud',
      brand_tier: 'enterprise',
      known_design_system: 'Microsoft Fluent Design System',
      design_expectations: [
        'Fluent UI — acrylic blur, reveal lighting, depth layers',
        'Segoe UI typography system — consistent across all surfaces',
        'Blue (#0078D4) as the primary brand and action color',
        'Accessibility-first — WCAG AA minimum, AAA preferred',
        'Responsive across all device sizes and input modes',
      ],
      brand_description:
        'Microsoft builds enterprise productivity and cloud software following the Fluent Design System.',
    },
  ],
  [
    'teams.microsoft.com',
    {
      brand_name: 'Microsoft',
      industry: 'Enterprise Software / Cloud',
      brand_tier: 'enterprise',
      known_design_system: 'Microsoft Fluent Design System',
      design_expectations: [
        'Fluent UI — acrylic blur, reveal lighting, depth layers',
        'Segoe UI typography system — consistent across all surfaces',
        'Blue (#0078D4) as the primary brand and action color',
        'Accessibility-first — WCAG AA minimum, AAA preferred',
        'Responsive across all device sizes and input modes',
      ],
      brand_description:
        'Microsoft builds enterprise productivity and cloud software following the Fluent Design System.',
    },
  ],
  [
    'spotify.com',
    {
      brand_name: 'Spotify',
      industry: 'Music Streaming',
      brand_tier: 'enterprise',
      known_design_system: 'Spotify Encore Design System',
      design_expectations: [
        'Dark surfaces — Spotify Black (#191414) is the primary background',
        'Green (#1DB954) is the sole brand accent for CTAs and active states',
        'Album artwork drives the visual experience — UI must not compete',
        'Card-based browsing with consistent 1:1 artwork aspect ratios',
      ],
      brand_description:
        "Spotify is a global music streaming platform with a dark, content-forward visual system anchored by its iconic green.",
    },
  ],
  [
    'slack.com',
    {
      brand_name: 'Slack',
      industry: 'Enterprise Communication / SaaS',
      brand_tier: 'enterprise',
      known_design_system: 'Slack Design System',
      design_expectations: [
        'Three-panel layout — workspace, channel list, message thread',
        'Aubergine (#4A154B) as the primary brand color in sidebar',
        'Message-first — UI chrome minimized to maximize content area',
        'Emoji reactions and thread replies must be easily discoverable',
      ],
      brand_description:
        'Slack is an enterprise messaging platform with a distinctive three-panel layout and strong brand color use.',
    },
  ],
])

const AiDetectionSchema = z.object({
  brand_name: z.string().nullable(),
  domain: z.string().nullable(),
  industry: z.string().nullable(),
  brand_tier: z.enum(['enterprise', 'startup', 'personal', 'unknown']),
  known_design_system: z.string().nullable(),
  design_expectations: z.array(z.string()),
  brand_description: z.string().nullable(),
})

function normalizeRootDomain(url: string): string {
  try {
    let normalized = url
    if (!normalized.startsWith('http://') && !normalized.startsWith('https://')) {
      normalized = `https://${normalized}`
    }
    const parsed = new URL(normalized)
    // Return full hostname for multi-level matches (e.g. docs.google.com)
    return parsed.hostname.toLowerCase()
  } catch {
    return url.toLowerCase()
  }
}

function lookupKnownBrand(hostname: string): KnownBrandEntry | null {
  // Try exact match first
  if (KNOWN_BRANDS.has(hostname)) {
    return KNOWN_BRANDS.get(hostname)!
  }

  // Try stripping www.
  const noWww = hostname.replace(/^www\./, '')
  if (KNOWN_BRANDS.has(noWww)) {
    return KNOWN_BRANDS.get(noWww)!
  }

  // Try root domain (e.g. mail.google.com → google.com)
  const parts = noWww.split('.')
  if (parts.length > 2) {
    const rootDomain = parts.slice(-2).join('.')
    if (KNOWN_BRANDS.has(rootDomain)) {
      return KNOWN_BRANDS.get(rootDomain)!
    }
  }

  return null
}

export async function detectBrand(input: {
  url?: string
  imageBase64?: string
  mimeType?: string
}): Promise<BrandContext> {
  try {
    // Step 1: URL-based instant lookup
    if (input.url) {
      const hostname = normalizeRootDomain(input.url)
      const entry = lookupKnownBrand(hostname)
      if (entry) {
        return {
          detected: true,
          domain: hostname.replace(/^www\./, ''),
          ...entry,
        }
      }
    }

    // Step 2: AI-based detection
    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = []

    if (input.imageBase64 && input.mimeType) {
      messages.push({
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: {
              url: `data:${input.mimeType};base64,${input.imageBase64}`,
              detail: 'low',
            },
          },
          {
            type: 'text',
            text: input.url
              ? `This screenshot is from: ${input.url}. Identify the brand/company.`
              : 'Identify the brand or company shown in this screenshot.',
          },
        ],
      })
    } else if (input.url) {
      messages.push({
        role: 'user',
        content: `Identify the brand or company for this URL: ${input.url}`,
      })
    } else {
      return FALLBACK
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      max_tokens: 300,
      messages: [
        {
          role: 'system',
          content:
            'You are a brand identification assistant. Identify the company, product, or website shown. Return ONLY valid JSON with no markdown and no preamble. If the brand cannot be identified with confidence, return null for all fields. Schema: {"brand_name": string|null, "domain": string|null, "industry": string|null, "brand_tier": "enterprise"|"startup"|"personal"|"unknown", "known_design_system": string|null, "design_expectations": string[], "brand_description": string|null}',
        },
        ...messages,
      ],
    })

    const raw = response.choices[0]?.message?.content ?? ''
    const parsed = JSON.parse(raw) as unknown
    const validated = AiDetectionSchema.parse(parsed)

    return {
      detected: validated.brand_name !== null,
      brand_name: validated.brand_name,
      domain: validated.domain,
      industry: validated.industry,
      brand_tier: validated.brand_tier,
      known_design_system: validated.known_design_system,
      design_expectations: validated.design_expectations,
      brand_description: validated.brand_description,
    }
  } catch {
    return FALLBACK
  }
}
