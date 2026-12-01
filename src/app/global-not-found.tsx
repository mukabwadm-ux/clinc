import type { Metadata } from 'next'
import './globals.css'
import { poppins } from './fonts'
import NotFoundContent from '@/components/NotFoundContent'
import { localeTags } from '@/lib/i18n/config'
import { LocaleProvider } from '@/lib/i18n/LocaleProvider'
import { getRequestLocale } from '@/lib/i18n/server'
import { common } from '@/lib/i18n/dictionaries/common'

// 404 for URLs that match no route. It bypasses the [lang] root layout, so it
// renders its own document; the language comes from the middleware header.

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLocale()
  return { title: `${common[lang].notFound.title} | Clin Corp Kenya`, robots: { index: false } }
}

export default async function GlobalNotFound() {
  const lang = await getRequestLocale()
  return (
    <html lang={localeTags[lang]} className={poppins.variable}>
      <body className="font-sans antialiased bg-dark text-white">
        <LocaleProvider locale={lang}>
          <NotFoundContent lang={lang} />
        </LocaleProvider>
      </body>
    </html>
  )
}
