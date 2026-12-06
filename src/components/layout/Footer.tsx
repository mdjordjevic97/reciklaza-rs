import Link from 'next/link'
import { Recycle, Mail, Phone, MapPin } from 'lucide-react'
import AdBannerSlot from '@/components/ads/AdBannerSlot'

const gradovi = ['Beograd', 'Novi Sad', 'Niš', 'Kragujevac', 'Subotica']

const seoSakupljaci = gradovi.map(g => ({
  label: `Sakupljači otpada ${g}`,
  href: `/korisnici?userType=COLLECTOR&city=${encodeURIComponent(g)}`,
}))

const seoOglasi = [
  { label: 'Otkup papira Beograd', href: '/oglasi?wasteCategory=nemetali&city=Beograd' },
  { label: 'Otkup metala Novi Sad', href: '/oglasi?wasteCategory=metali&city=Novi+Sad' },
  { label: 'Otkup plastike Niš', href: '/oglasi?wasteCategory=nemetali&city=Niš' },
  { label: 'Otkup obojenih metala', href: '/oglasi?wasteCategory=obojeni-metali' },
  { label: 'Otkup elektronskog otpada', href: '/oglasi?wasteCategory=posebni-tokovi' },
  { label: 'Otkup ambalažnog otpada', href: '/oglasi?wasteCategory=ambalazni-otpad' },
]

export default function Footer() {
  return (
    <>
      <AdBannerSlot position="BOTTOM" className="w-full max-h-24 overflow-hidden" />
      <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
                <Recycle size={20} className="text-white" />
              </div>
              <span className="text-white font-bold text-xl">Reciklaža<span className="text-gray-500 font-normal text-sm">.rs</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Platforma za kupovinu i prodaju otpada u Srbiji. Povežite se sa generatorima i sakupljačima otpada.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-sm">
                <Mail size={15} className="text-primary-400 shrink-0" />
                <span>office@reciklaza.rs</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone size={15} className="text-primary-400 shrink-0" />
                <span>+381 66 571 9163</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin size={15} className="text-primary-400 shrink-0" />
                <span>Beograd, Srbija</span>
              </div>
            </div>
          </div>

          {/* Platforma */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">Platforma</h3>
            <ul className="space-y-2.5">
              <li><Link href="/oglasi" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">Pregledaj oglase</Link></li>
              <li><Link href="/oglasi/novi" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">Postavi oglas</Link></li>
              <li><Link href="/korisnici" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">Korisnici</Link></li>
              <li><Link href="/registracija" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">Registracija</Link></li>
              <li><Link href="/uslovi-koriscenja" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">Uslovi korišćenja</Link></li>
              <li><Link href="/politika-privatnosti" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">Politika privatnosti</Link></li>
            </ul>
          </div>

          {/* SEO: Sakupljači po gradovima */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">Sakupljači po gradu</h3>
            <ul className="space-y-2.5">
              {seoSakupljaci.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SEO: Oglasi po vrsti */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">Otkup otpada</h3>
            <ul className="space-y-2.5">
              {seoOglasi.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <p className="text-center text-xs text-gray-500">
            © {new Date().getFullYear()} Reciklaža.rs. Sva prava zadržana.
          </p>
        </div>
      </div>
      </footer>
    </>
  )
}
