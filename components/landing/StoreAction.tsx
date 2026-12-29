import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { storeLink, type Channel } from '@/app/ios-link'

export function StoreAction({ placement }: { placement: Channel }) {
  const url = storeLink(placement)
  if (url)
    return (
      <a data-placement={placement} href={url} className="store-link">
        <Image
          src="/w1/app-store.svg"
          width={144}
          height={48}
          alt="Download on the App Store"
          unoptimized
        />
      </a>
    )
  const label = placement === 'article' ? 'Explore the app tour' : 'See how it works'
  return (
    <a
      data-placement={placement}
      href={placement === 'plans' ? '#how-it-works' : '/#how-it-works'}
      className="demo-link"
    >
      {label}
      <ArrowRight aria-hidden size={17} />
    </a>
  )
}
