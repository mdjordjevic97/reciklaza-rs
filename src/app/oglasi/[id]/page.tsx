import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { getCategoryLabel } from '@/lib/constants/waste-categories'
import ListingDetailClient from './ListingDetailClient'

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const listing = await prisma.listing.findUnique({
    where: { id },
    select: {
      title: true,
      description: true,
      wasteCategory: true,
      wasteSubcategory: true,
      municipality: true,
      quantity: true,
      unit: true,
      pricePerUnit: true,
      images: { select: { imageUrl: true }, take: 1 },
    },
  })
  if (!listing) return { title: 'Oglas nije pronađen | Reciklaža.rs' }

  const category = getCategoryLabel(listing.wasteSubcategory || listing.wasteCategory)
  const price = listing.pricePerUnit
    ? ` — ${Number(listing.pricePerUnit).toLocaleString('sr-RS')} RSD/${listing.unit}`
    : ''
  const qty = `${Number(listing.quantity).toLocaleString('sr-RS')} ${listing.unit}`
  const description = `${listing.title} — ${qty} ${category} u ${listing.municipality}${price}. ${listing.description.slice(0, 120)}...`

  return {
    title: `${listing.title} — ${listing.municipality} | Reciklaža.rs`,
    description,
    openGraph: {
      title: `${listing.title} — ${listing.municipality}`,
      description,
      images: listing.images[0] ? [listing.images[0].imageUrl] : [],
    },
  }
}

export default async function OglasPage({ params }: Props) {
  const { id } = await params

  const listing = await prisma.listing.findUnique({
    where: { id },
    select: {
      title: true,
      description: true,
      wasteCategory: true,
      wasteSubcategory: true,
      municipality: true,
      quantity: true,
      unit: true,
      pricePerUnit: true,
      currency: true,
      createdAt: true,
      images: { select: { imageUrl: true }, take: 1 },
      user: { select: { companyName: true, city: true } },
    },
  })

  const jsonLd = listing ? {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: listing.title,
    description: listing.description.slice(0, 300),
    category: getCategoryLabel(listing.wasteSubcategory || listing.wasteCategory),
    image: listing.images[0]?.imageUrl,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: listing.currency || 'RSD',
      price: listing.pricePerUnit ? Number(listing.pricePerUnit) : undefined,
      seller: {
        '@type': 'Organization',
        name: listing.user.companyName,
        address: { '@type': 'PostalAddress', addressLocality: listing.user.city, addressCountry: 'RS' },
      },
    },
    datePublished: listing.createdAt,
  } : null

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ListingDetailClient />
    </>
  )
}
