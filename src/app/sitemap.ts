import type { MetadataRoute } from 'next'
import { materials, cities } from '@/lib/seo-data'

const BASE = 'https://reciklaza.rs'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE, priority: 1.0, changeFrequency: 'daily' as const },
    { url: `${BASE}/oglasi`, priority: 0.9, changeFrequency: 'hourly' as const },
    { url: `${BASE}/korisnici`, priority: 0.8, changeFrequency: 'daily' as const },
    { url: `${BASE}/prijava`, priority: 0.5, changeFrequency: 'monthly' as const },
    { url: `${BASE}/registracija`, priority: 0.6, changeFrequency: 'monthly' as const },
  ]

  const otkupPages = Object.keys(materials).flatMap(mat =>
    Object.keys(cities).map(grad => ({
      url: `${BASE}/otkup/${mat}/${grad}`,
      priority: 0.7,
      changeFrequency: 'daily' as const,
    }))
  )

  const sakupljaciPages = Object.keys(cities).map(grad => ({
    url: `${BASE}/sakupljaci/${grad}`,
    priority: 0.7,
    changeFrequency: 'daily' as const,
  }))

  return [...staticPages, ...otkupPages, ...sakupljaciPages]
}
