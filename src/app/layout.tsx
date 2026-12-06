import type { Metadata } from "next"
import { SessionProvider } from "next-auth/react"
import Script from "next/script"
import "./globals.css"

export const metadata: Metadata = {
  title: "Reciklaža.rs — Kupovina i prodaja otpada",
  description: "Marketplace za kupovinu i prodaju otpada. Povežite se sa generatorima i sakupljačima otpada u Srbiji.",
  verification: {
    google: '_wMnF4qPzDrM2QOV6JWTVhFUXWENeuG24MFr1hZZiLY',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sr" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col bg-gray-50">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-F11RHD64HJ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-F11RHD64HJ');
          `}
        </Script>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  )
}
