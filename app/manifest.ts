import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MealEase – Make family meals easy',
    short_name: 'MealEase',
    id: '/',
    description:
      'MealEase helps you decide what to cook with simple, smart meal plans for your whole family.',
    start_url: '/',
    scope: '/',
    display: 'browser',

    orientation: 'portrait',
    lang: 'en-US',
    dir: 'ltr',
    background_color: '#ffffff',
    theme_color: '#064E3B',
    categories: ['food', 'lifestyle', 'productivity'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/apple-touch-icon-180.png', sizes: '180x180', type: 'image/png' },
    ],
  }
}

