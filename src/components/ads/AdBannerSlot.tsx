'use client'

import { useEffect, useState } from 'react'

type Banner = {
  id: string
  imageUrl: string
  linkUrl: string
  altText: string | null
}

type Position = 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT'

export default function AdBannerSlot({ position }: { position: Position }) {
  const [banner, setBanner] = useState<Banner | null>(null)

  useEffect(() => {
    fetch(`/api/banners?position=${position}`)
      .then(r => r.json())
      .then((data: Banner[]) => setBanner(data[0] ?? null))
      .catch(() => {})
  }, [position])

  if (!banner) return null

  if (position === 'LEFT' || position === 'RIGHT') {
    return (
      <a
        href={banner.linkUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="block sticky top-4"
      >
        <img
          src={banner.imageUrl}
          alt={banner.altText || 'Reklama'}
          className="w-full h-auto block rounded-xl"
        />
      </a>
    )
  }

  // TOP / BOTTOM — horizontal strip
  return (
    <div className="w-full bg-gray-50 border-b border-gray-100">
      <div className="max-w-[728px] mx-auto px-3 py-2">
        <a
          href={banner.linkUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="block"
        >
          <img
            src={banner.imageUrl}
            alt={banner.altText || 'Reklama'}
            className="w-full h-auto block rounded-lg shadow-sm"
          />
        </a>
        <p className="text-[10px] text-gray-400 text-right mt-0.5">Reklama</p>
      </div>
    </div>
  )
}
