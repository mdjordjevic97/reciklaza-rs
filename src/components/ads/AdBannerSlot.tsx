'use client'

import { useEffect, useState } from 'react'

type Banner = {
  id: string
  imageUrl: string
  linkUrl: string
  altText: string | null
}

type Props = {
  position: 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT'
  className?: string
}

export default function AdBannerSlot({ position, className = '' }: Props) {
  const [banner, setBanner] = useState<Banner | null>(null)

  useEffect(() => {
    fetch(`/api/banners?position=${position}`)
      .then(r => r.json())
      .then((data: Banner[]) => setBanner(data[0] ?? null))
      .catch(() => {})
  }, [position])

  if (!banner) return null

  return (
    <div className={`ad-banner ${className}`}>
      <a href={banner.linkUrl} target="_blank" rel="noopener noreferrer sponsored">
        <img
          src={banner.imageUrl}
          alt={banner.altText || 'Reklama'}
          className="w-full h-auto block"
        />
      </a>
    </div>
  )
}
