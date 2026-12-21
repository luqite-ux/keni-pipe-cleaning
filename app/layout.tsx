import type { Metadata, Viewport } from 'next'
import { Archivo, Inter } from 'next/font/google'
import './globals.css'
import { QuoteProvider } from '@/components/quote-provider'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { AnalyticsListener } from '@/components/analytics-listener'
import { getBackendProducts, getTenantSiteData } from '@/lib/data-backend'
import { getSiteContent } from '@/lib/site-content/site-content'
import { findModule, typoStyle } from '@/lib/site-content/display'
import { buildOrganizationAndWebsiteSchema, serializeJsonLd } from '@/lib/seo-schema'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  weight: ['500', '600', '700', '800'],
})

const siteDomainRaw = process.env.SITE_CONTENT_DOMAIN?.trim() || 'kenipipecleaning.com'
const metadataBaseUrl = new URL(siteDomainRaw.startsWith('http') ? siteDomainRaw : `https://${siteDomainRaw}`)

export const metadata: Metadata = {
  metadataBase: metadataBaseUrl,
  title: {
    default: 'KNG Precision Pipe Cleaning Machines | Ningbo Keni',
    template: '%s | KNG',
  },
  description:
    'Precision metal pipe inner-wall and outer-wall cleaning machines for φ6–φ120 mm bores, straight tubes to 60 m and coils to 800 m.',
  icons: {
    icon: [
      { url: '/brand/keni-favicon-64.png', sizes: '64x64', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/brand/keni-apple-180.png', sizes: '180x180', type: 'image/png' }],
    shortcut: ['/favicon.ico'],
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
}

export const viewport: Viewport = {
  themeColor: '#14171A',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [tenant, productsEn, productsZh, snapshot] = await Promise.all([
    getTenantSiteData('en'),
    getBackendProducts('en'),
    getBackendProducts('zh'),
    getSiteContent('en'),
  ])
  const productsByLocale = { en: productsEn, zh: productsZh }
  const headerMod = findModule(snapshot, '/', 'header')
  const navStyle = typoStyle(headerMod?.styles, 'nav_item')
  const host = process.env.SITE_CONTENT_DOMAIN?.trim() || tenant.domain || 'kenipipecleaning.com'
  const baseUrl = host.startsWith('http') ? host.replace(/\/+$/, '') : `https://${host}`
  const orgSchema = buildOrganizationAndWebsiteSchema({
    siteUrl: baseUrl,
    legalName: tenant.legalName,
    brandName: tenant.brandName,
    logoUrl: tenant.logoUrl,
    email: tenant.contactEmail,
    telephone: tenant.contactPhone,
    address: {
      streetAddress: tenant.address,
      addressLocality: 'Ningbo',
      addressRegion: 'Zhejiang',
      addressCountry: 'CN',
    },
  })

  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${archivo.variable} font-sans antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgSchema) }} />
        <QuoteProvider productsByLocale={productsByLocale}>
          <AnalyticsListener />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <SiteHeader productsByLocale={productsByLocale} navStyle={navStyle} />
          <main id="main">{children}</main>
          <SiteFooter productsByLocale={productsByLocale} contactEmail={tenant.contactEmail} />
        </QuoteProvider>
        {process.env.NEXT_PUBLIC_TENANT_ID ? (
          <script
            async
            src={`https://admin.globle-trade.com/api/public/analytics.js?tenantId=${encodeURIComponent(process.env.NEXT_PUBLIC_TENANT_ID)}`}
          />
        ) : null}
      </body>
    </html>
  )
}
