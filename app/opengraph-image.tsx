import { ImageResponse } from 'next/og'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'MealEase for iPhone. One dinner. Every plate. Less waste.'

export default function OGImage() {
  const icon = readFileSync(join(process.cwd(), 'public/icons/icon-192.png')).toString('base64')
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: 86,
        background: '#103b30',
        color: '#fff9eb',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', fontSize: 86, letterSpacing: -3 }}>
        <span style={{ fontSize: 38, letterSpacing: 0, marginBottom: 36 }}>
          MealEase for iPhone
        </span>
        <span>One dinner.</span>
        <span>Every plate.</span>
        <span style={{ color: '#ffbc76' }}>Less waste.</span>
      </div>
      <div
        style={{
          display: 'flex',
          padding: 46,
          borderRadius: 180,
          background: '#103b30',
          border: '2px solid #a6cda8',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={'data:image/png;base64,' + icon} width={240} height={240} alt="" />
      </div>
    </div>,
    size,
  )
}
