import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Package, ArrowRight, ChevronRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import AdBannerSlot from '@/components/ads/AdBannerSlot'
import { prisma } from '@/lib/prisma'
import { materials, cities } from '@/lib/seo-data'
import { formatPrice } from '@/lib/utils/format'

export const revalidate = 3600

type Props = { params: Promise<{ materijal: string; grad: string }> }

export async function generateStaticParams() {
  return Object.keys(materials).flatMap(mat =>
    Object.keys(cities).map(grad => ({ materijal: mat, grad }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { materijal, grad } = await params
  const mat = materials[materijal]
  const city = cities[grad]
  if (!mat || !city) return {}
  return {
    title: `Otkup ${mat.labelGenitive} — ${city} | Reciklaža.rs`,
    description: `${mat.description} Pogledajte oglase za otkup ${mat.labelGenitive} u ${city}u i okolini.`,
  }
}

export default async function OtkupPage({ params }: Props) {
  const { materijal, grad } = await params
  const mat = materials[materijal]
  const city = cities[grad]
  if (!mat || !city) notFound()

  const [listings, collectors] = await Promise.all([
    prisma.listing.findMany({
      where: {
        status: 'ACTIVE',
        wasteSubcategory: mat.wasteSubcategory,
        municipality: { contains: city },
      },
      include: {
        images: { orderBy: { displayOrder: 'asc' }, take: 1 },
        user: { select: { companyName: true, verified: true } },
      },
      orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
      take: 12,
    }),
    prisma.user.findMany({
      where: {
        userType: 'COLLECTOR',
        verified: true,
        city: { contains: city },
      },
      select: { id: true, companyName: true, city: true },
      take: 6,
    }),
  ])

  const otherCities = Object.entries(cities).filter(([s]) => s !== grad).slice(0, 8)
  const otherMaterials = Object.entries(materials).filter(([s]) => s !== materijal).slice(0, 6)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Oglasi', item: 'https://reciklaza.rs/oglasi' },
          { '@type': 'ListItem', position: 2, name: mat.label, item: `https://reciklaza.rs/otkup/${materijal}/beograd` },
          { '@type': 'ListItem', position: 3, name: city, item: `https://reciklaza.rs/otkup/${materijal}/${grad}` },
        ],
      },
      {
        '@type': 'WebPage',
        name: `Otkup ${mat.labelGenitive} — ${city}`,
        description: mat.description,
        url: `https://reciklaza.rs/otkup/${materijal}/${grad}`,
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <AdBannerSlot position="TOP" />
      <main className="flex-1">
        <div className="bg-gradient-to-r from-primary-800 to-primary-600 py-10 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-primary-200 text-sm mb-3">
              <Link href="/oglasi" className="hover:text-white">Oglasi</Link>
              <ChevronRight size={14} />
              <span className="text-primary-200 capitalize">{mat.label}</span>
              <ChevronRight size={14} />
              <span className="text-white">{city}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Otkup {mat.labelGenitive} — {city}
            </h1>
            <p className="text-primary-100 mt-2 max-w-2xl">{mat.description}</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            {/* Glavni sadrzaj */}
            <div className="lg:col-span-3 space-y-8">

              {/* Oglasi */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900">
                    Oglasi za {mat.label.toLowerCase()} u {city}u
                    {listings.length > 0 && (
                      <span className="ml-2 text-sm font-normal text-gray-400">({listings.length})</span>
                    )}
                  </h2>
                  <Link
                    href={`/oglasi?wasteSubcategory=${mat.wasteSubcategory}&municipality=${encodeURIComponent(city)}`}
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                  >
                    Svi oglasi <ArrowRight size={14} />
                  </Link>
                </div>

                {listings.length === 0 ? (
                  <div className="bg-gray-50 rounded-2xl border border-dashed border-gray-200 p-10 text-center">
                    <Package size={36} className="text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 mb-3">
                      Trenutno nema aktivnih oglasa za {mat.label.toLowerCase()} u {city}u.
                    </p>
                    <Link href="/registracija" className="text-primary-600 font-medium text-sm hover:underline">
                      Registrujte se i postavite oglas →
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {listings.map(listing => (
                      <Link
                        key={listing.id}
                        href={`/oglasi/${listing.id}`}
                        className="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all overflow-hidden"
                      >
                        {listing.images[0] ? (
                          <img
                            src={listing.images[0].imageUrl}
                            alt={listing.title}
                            className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-36 bg-gray-100 flex items-center justify-center">
                            <Package size={32} className="text-gray-300" />
                          </div>
                        )}
                        <div className="p-4">
                          <h3 className="font-semibold text-gray-900 line-clamp-1 group-hover:text-primary-700 transition-colors">
                            {listing.title}
                          </h3>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm text-gray-500 flex items-center gap-1">
                              <MapPin size={12} />{listing.municipality}
                            </span>
                            <span className="text-sm font-bold text-primary-600">
                              {formatPrice(listing.pricePerUnit ? Number(listing.pricePerUnit) : null)}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 mt-1">{listing.user.companyName}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </section>

              {/* Sakupljaci */}
              {collectors.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">
                    Registrovani sakupljači {mat.labelGenitive} u {city}u
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {collectors.map(user => (
                      <Link
                        key={user.id}
                        href={`/profil/${user.id}`}
                        className="bg-white rounded-xl border border-gray-200 p-4 hover:border-primary-200 hover:shadow-sm transition-all flex items-center gap-3"
                      >
                        <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                          <span className="text-primary-700 font-bold text-sm">{user.companyName[0]}</span>
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 truncate">{user.companyName}</p>
                          <p className="text-xs text-gray-400 flex items-center gap-1">
                            <MapPin size={10} />{user.city}
                          </p>
                        </div>
                        <ChevronRight size={16} className="text-gray-300 shrink-0 ml-auto" />
                      </Link>
                    ))}
                  </div>
                </section>
              )}

            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-primary-50 border border-primary-100 rounded-2xl p-5">
                <h3 className="font-bold text-primary-900 mb-2">Imate {mat.label.toLowerCase()}?</h3>
                <p className="text-sm text-primary-700 mb-4">
                  Postavite oglas besplatno i povežite se sa kupcima u {city}u.
                </p>
                <Link
                  href="/registracija"
                  className="block w-full text-center bg-primary-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-700 transition-colors"
                >
                  Postavi oglas →
                </Link>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">
                  Otkup {mat.labelGenitive} u drugim gradovima
                </h3>
                <ul className="space-y-1.5">
                  {otherCities.map(([slug, name]) => (
                    <li key={slug}>
                      <Link
                        href={`/otkup/${materijal}/${slug}`}
                        className="text-sm text-gray-600 hover:text-primary-600 flex items-center gap-1.5 transition-colors"
                      >
                        <ChevronRight size={12} className="text-gray-300" />
                        {name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">
                  Ostale vrste otpada u {city}u
                </h3>
                <ul className="space-y-1.5">
                  {otherMaterials.map(([slug, data]) => (
                    <li key={slug}>
                      <Link
                        href={`/otkup/${slug}/${grad}`}
                        className="text-sm text-gray-600 hover:text-primary-600 flex items-center gap-1.5 transition-colors"
                      >
                        <ChevronRight size={12} className="text-gray-300" />
                        {data.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
