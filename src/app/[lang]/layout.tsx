import type { Metadata } from 'next'
import { GoogleTagManager } from '@next/third-parties/google'
import '../globals.css'
import { poppins } from '../fonts'
import JsonLd from '@/components/JsonLd'
import { SITE_URL, SITE_NAME } from '@/lib/site'
import { locales, localeTags } from '@/lib/i18n/config'
import { LocaleProvider } from '@/lib/i18n/LocaleProvider'
import { getLocale } from '@/lib/i18n/server'
import { localeAlternates, ogLocale } from '@/lib/i18n/metadata'
import { common } from '@/lib/i18n/dictionaries/common'

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLocale(params)
  const t = common[lang].meta
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.defaultTitle, template: t.titleTemplate },
    description: t.description,
    keywords: [
      'Hempel distributor Kenya',
      'industrial coatings Kenya',
      'marine coatings East Africa',
      'Hempel paints Nairobi',
      'anti-corrosion coatings Kenya',
      'anti-fouling paint Kenya',
      'protective coatings Nairobi',
      'Clin Corp Kenya',
      'Hempel authorized distributor',
      'paint distributor Kenya',
      'hull protection coatings',
      'industrial paint Nairobi',
      'marine paint Mombasa',
      'coating solutions East Africa',
      'infrastructure coatings Kenya',
      ...(lang === 'sw' ? ['rangi za Hempel Kenya', 'rangi za viwandani Kenya', 'rangi za meli', 'rangi za kuzuia kutu'] : []),
    ],
    authors: [{ name: 'Clin Corp Limited', url: SITE_URL }],
    creator: 'Clin Corp Limited',
    publisher: 'Clin Corp Limited',
    category: 'Industrial Coatings & Paint Distribution',
    openGraph: {
      type: 'website',
      ...ogLocale(lang),
      url: lang === 'en' ? SITE_URL : `${SITE_URL}/${lang}`,
      siteName: SITE_NAME,
      title: t.ogTitle,
      description: t.ogDescription,
      images: [{ url: '/clincorp_logo.png', width: 1200, height: 630, alt: t.ogImageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.twitterTitle,
      description: t.twitterDescription,
      images: ['/clincorp_logo.png'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: localeAlternates(lang, ''),
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const lang = await getLocale(params)
  return (
    <html lang={localeTags[lang]} className={poppins.variable}>
      <GoogleTagManager gtmId="GTM-K75QTRD8" />
      <body className="font-sans antialiased bg-dark text-white">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K75QTRD8"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <JsonLd />
        <LocaleProvider locale={lang}>{children}</LocaleProvider>
      </body>
    </html>
  )
}
