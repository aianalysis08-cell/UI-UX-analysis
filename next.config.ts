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
  // Prevent webpack from bundling native binary packages
  serverExternalPackages: [
    'playwright',
    'playwright-core',
    '@sparticuz/chromium-min',
  ],
}

export default nextConfig
