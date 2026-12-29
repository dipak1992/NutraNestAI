import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { MarketingEvents } from './MarketingEvents'
import './globals.css'

import { CANONICAL_ORIGIN } from '@/lib/seo'
import { organizationSchema } from '@/lib/schema'
const productStory =
  'Find a family dinner from ingredients you have, personalize portions and plan leftovers with MealEase for iPhone.'

const inter = localFont({
  src: './fonts/Inter.woff2',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
})
const fraunces = localFont({
  src: './fonts/Fraunces.woff2',
  variable: '--font-serif',
  display: 'swap',
  weight: '100 900',
  adjustFontFallback: 'Times New Roman',
})

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_ORIGIN),
  title: {
    default: 'MealEase | Family dinner ideas for iPhone',
    template: '%s | MealEase',
  },
  description: productStory,
  keywords: [
    'meal prep app',
    'meal planning app',
    'AI meal prep planner',
    'weekly meal prep with grocery list',
    'meal prep for parents',
  ],
  verification: {
    google: 'aoHrAUtSNbdA6qSxTWXVEf994RpCiJeKS5RxBu4R3pY',
    other: {
      'facebook-domain-verification': 'v2il20rtewlrrpvhh26k297njx1el5',
    },
  },
  icons: {
    icon: [
      { url: '/icons/favicon-96.png', type: 'image/png', sizes: '96x96' },
      { url: '/icons/favicon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icons/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icons/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/icons/apple-touch-icon-180.png', type: 'image/png', sizes: '180x180' }],
    shortcut: '/icons/favicon-96.png',
  },
  openGraph: {
    title: 'MealEase | Family dinner ideas for iPhone',
    description: productStory,
    type: 'website',
    url: '/',
    siteName: 'MealEase',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'MealEase | Family dinner ideas for iPhone',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MealEase | Family dinner ideas for iPhone',
    description: productStory,
    images: ['/twitter-image'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,

  viewportFit: 'cover',
  themeColor: '#0A5C44',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <body className="flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({ ...organizationSchema, description: productStory }),
          }}
        />
        {process.env.NEXT_PUBLIC_WEBSITE_ANALYTICS === 'enabled' &&
          process.env.NEXT_PUBLIC_POSTHOG_KEY &&
          process.env.NEXT_PUBLIC_PRIVATE_PREVIEW !== '1' && <MarketingEvents />}
        {children}
      </body>
    </html>
  )
}
