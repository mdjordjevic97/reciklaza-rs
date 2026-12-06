import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin',
          '/api/',
          '/poruke',
          '/profil/*/izmeni',
          '/oglasi/novi',
          '/oglasi/*/izmeni',
          '/cekanje-odobrenja',
          '/prijava',
          '/registracija',
        ],
      },
    ],
    sitemap: 'https://reciklaza.rs/sitemap.xml',
  }
}
