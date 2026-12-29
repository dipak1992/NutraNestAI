import Image from 'next/image'

export function Brand() {
  return (
    <span className="brand-mark inline-flex items-center gap-2 text-[19px] font-bold tracking-tight">
      <Image
        src="/icons/icon-192.png"
        alt=""
        width={38}
        height={38}
        unoptimized
        className="rounded-[24%]"
      />
      MealEase AI
    </span>
  )
}
