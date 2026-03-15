import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'logo.clearbit.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.supabase.co',
        pathname: '/storage/**',
      },
    ],
  },
  // These packages use native binaries and must NOT be bundled by webpack.
  // playwright-core and @sparticuz/chromium are used server-side only.
  serverExternalPackages: [
    'playwright',
    'playwright-core',
    '@sparticuz/chromium',
  ],
}

export default nextConfig
