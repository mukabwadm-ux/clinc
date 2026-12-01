import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'
import { getLocale } from '@/lib/i18n/server'
import { localeAlternates } from '@/lib/i18n/metadata'
import { contactPage } from '@/lib/i18n/dictionaries/contact'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLocale(params)
  const t = contactPage[lang].meta
  return {
    title: t.title,
    description: t.description,
    alternates: localeAlternates(lang, '/contact'),
  }
}

export default async function ContactPage({ params }: Props) {
  const lang = await getLocale(params)
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-dark pt-20">
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
