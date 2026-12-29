import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MealEase AI – Family meal planning for iPhone',
    short_name: 'MealEase',
    id: '/',
    description:
      'MealEase helps you decide what to cook with simple, smart meal plans for your whole family.',
    start_url: '/',
    scope: '/',
    display: 'browser',


    lang: 'en-US',
    dir: 'ltr',
    background_color: '#faf9f3',
    theme_color: '#0A5C44',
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

