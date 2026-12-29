import path from 'node:path'
import type { NextConfig } from 'next'
import createMDX from '@next/mdx'

const privatePreview =
  process.env.VERCEL_ENV === 'preview' ||
  (process.env.VERCEL_ENV !== 'production' && process.env.NEXT_PUBLIC_PRIVATE_PREVIEW === '1')
const securityHeaders = [
  ...(privatePreview ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] : []),
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'Cross-Origin-Opener-Policy',
    value: 'same-origin',
  },
  {
    key: 'Cross-Origin-Resource-Policy',
    value: 'same-origin',
  },
  // CSP is handled by proxy.ts.
]

const withMDX = createMDX({
  options: {
    remarkPlugins: [path.resolve('lib/blog/strip-header.cjs')],
    rehypePlugins: [],
  },
})

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_PRIVATE_PREVIEW: privatePreview ? '1' : '0' },
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  // Disable source maps in production to prevent exposing application logic
  productionBrowserSourceMaps: false,
  // Tree-shake heavy icon/utility libraries for smaller bundles
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 100],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [360, 414, 640, 768, 1024, 1280, 1440],
    imageSizes: [32, 44, 64, 96, 128, 256, 384, 512],
    remotePatterns: [],
    localPatterns: [
      '/icons/**',
      '/w1/*.webp',
      '/w2/**',
      '/tour/founders.webp',
      '/press/mealease.png',
    ].map((pathname) => ({ pathname, search: '' })),
  },
  turbopack: {
    root: process.cwd(),
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      {
        source: '/:collection(w1|w2|tour)/:file([\\w-]+\\.webp)',
        headers: [
          {
            key: 'Cache-Control',
            value: privatePreview
              ? 'private, no-store'
              : 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
      {
        source: '/manifest.webmanifest',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }],
      },
    ]
  },
  async rewrites() {
    if (privatePreview || process.env.NEXT_PUBLIC_WEBSITE_ANALYTICS !== 'enabled') return []
    return [{ source: '/ingest/capture/', destination: 'https://us.i.posthog.com/i/v0/e/' }]
  },
  skipTrailingSlashRedirect: true,
}
export default withMDX(nextConfig)
