'use client'
import Image from 'next/image'
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ background: '#faf9f3', color: '#103b30', fontFamily: 'system-ui' }}>
        <main style={{ maxWidth: 520, margin: '12vh auto', padding: 24 }}>
          <Image src="/icons/icon-192.png" alt="MealEase" width={60} height={60} unoptimized />
          <h1>We couldn’t open this page.</h1>
          <button onClick={reset} style={{ padding: 12 }}>
            Try again
          </button>{' '}
          or <a href="mailto:hello@mealeaseai.com?subject=MealEase%20support%20question">hello@mealeaseai.com</a>
        </main>
      </body>
    </html>
  )
}
