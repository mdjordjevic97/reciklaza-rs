import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, ChevronRight, ShieldCheck } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import AdBannerSlot from '@/components/ads/AdBannerSlot'
import { prisma } from '@/lib/prisma'
import { cities, materials } from '@/lib/seo-data'

export const revalidate = 3600

type Props = { params: Promise<{ grad: string }> }

export async function generateStaticParams() {
  return Object.keys(cities).map(grad => ({ grad }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { grad } = await params
  const city = cities[grad]
  if (!city) return {}
  return {
    title: `Sakupljači otpada — ${city} | Reciklaža.rs`,
    description: `Pronađite registrovane sakupljače otpada u ${city}u. Ovlašćene firme za sakupljanje i transport otpada sa dozvolama.`,
  }
}

export default async function SakupljaciPage({ params }: Props) {
  const { grad } = await params
  const city = cities[grad]
  if (!city) notFound()

  const collectors = await prisma.user.findMany({
    where: {
      userType: 'COLLECTOR',
      city: { contains: city },
    },
    select: {
      id: true,
      companyName: true,
      city: true,
      verified: true,
      wasteCategories: true,
      _count: { select: { listings: { where: { status: 'ACTIVE' } } } },
    },
    orderBy: [{ verified: 'desc' }, { createdAt: 'desc' }],
  })

  const otherCities = Object.entries(cities).filter(([s]) => s !== grad)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Korisnici', item: 'https://reciklaza.rs/korisnici' },
      { '@type': 'ListItem', position: 2, name: `Sakupljači — ${city}`, item: `https://reciklaza.rs/sakupljaci/${grad}` },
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
              <Link href="/korisnici" className="hover:text-white">Korisnici</Link>
              <ChevronRight size={14} />
              <span className="text-white">Sakupljači — {city}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Sakupljači otpada — {city}
            </h1>
            <p className="text-primary-100 mt-2">
              Registrovane firme za sakupljanje i transport otpada u {city}u i okolini.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            <div className="lg:col-span-3">
              <p className="text-sm text-gray-500 mb-5">
                {collectors.length > 0
                  ? `${collectors.length} sakupljača pronađeno u ${city}u`
                  : `Nema registrovanih sakupljača u ${city}u`}
              </p>

              {collectors.length === 0 ? (
                <div className="bg-gray-50 rounded-2xl border border-dashed border-gray-200 p-10 text-center">
                  <p className="text-gray-500 mb-3">Nema registrovanih sakupljača u {city}u.</p>
                  <Link href="/registracija" className="text-primary-600 font-medium text-sm hover:underline">
                    Registrujte svoju firmu →
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {collectors.map(user => (
                    <Link
                      key={user.id}
                      href={`/profil/${user.id}`}
                      className="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all p-5"
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                          <span className="text-primary-700 font-bold text-lg">{user.companyName[0]}</span>
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="font-bold text-gray-900 truncate group-hover:text-primary-700 transition-colors">
                              {user.companyName}
                            </p>
                            {user.verified && <ShieldCheck size={15} className="text-primary-600 shrink-0" />}
                          </div>
                          <p className="text-sm text-gray-400 flex items-center gap-1 mt-0.5">
                            <MapPin size={12} />{user.city}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100">
                        <span>{user._count.listings} aktivnih oglasa</span>
                        <span className="text-primary-600 font-medium group-hover:underline">Pogledaj profil →</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-primary-50 border border-primary-100 rounded-2xl p-5">
                <h3 className="font-bold text-primary-900 mb-2">Sakupljate otpad?</h3>
                <p className="text-sm text-primary-700 mb-4">
                  Registrujte svoju firmu i pronađite generatore otpada u {city}u.
                </p>
                <Link
                  href="/registracija"
                  className="block w-full text-center bg-primary-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-700 transition-colors"
                >
                  Registrujte se →
                </Link>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">Sakupljači u drugim gradovima</h3>
                <ul className="space-y-1.5">
                  {otherCities.map(([slug, name]) => (
                    <li key={slug}>
                      <Link
                        href={`/sakupljaci/${slug}`}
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
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">Otkup otpada u {city}u</h3>
                <ul className="space-y-1.5">
                  {Object.entries(materials).slice(0, 8).map(([slug, data]) => (
                    <li key={slug}>
                      <Link
                        href={`/otkup/${slug}/${grad}`}
                        className="text-sm text-gray-600 hover:text-primary-600 flex items-center gap-1.5 transition-colors"
                      >
                        <ChevronRight size={12} className="text-gray-300" />
                        Otkup {data.labelGenitive}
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
