'use client'

import dynamic from 'next/dynamic'

const ExitIntentCapture = dynamic(
  () => import('@/components/landing/ExitIntentCapture').then((mod) => mod.ExitIntentCapture),
  { ssr: false }
)

export function ExitIntentCaptureClient() {
  return <ExitIntentCapture />
}
