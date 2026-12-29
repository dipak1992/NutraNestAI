import Image from 'next/image'

export function Brand() {
  return (
    <span className="brand-mark inline-flex items-center gap-2 text-[19px] font-bold tracking-tight">
      <picture>
        <source srcSet="/icons/favicon-96.png 96w, /icons/icon-192.png 192w" sizes="38px" />
        <Image
          src="/icons/icon-192.png"
          alt=""
          width={38}
          height={38}
          unoptimized
          className="rounded-[24%]"
        />
      </picture>
      MealEase AI
    </span>
  )
}
