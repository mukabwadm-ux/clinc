import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Hero from '@/components/sections/Hero'
import Stats from '@/components/sections/Stats'
import About from '@/components/sections/About'
import ManagingDirector from '@/components/sections/ManagingDirector'
import Expertise from '@/components/sections/Expertise'
import Credentials from '@/components/sections/Credentials'
import Footer from '@/components/sections/Footer'
import { getLocale } from '@/lib/i18n/server'
import { localeAlternates } from '@/lib/i18n/metadata'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLocale(params)
  return { alternates: localeAlternates(lang, '') }
}

export default async function Home({ params }: Props) {
  const lang = await getLocale(params)
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats lang={lang} />
      <About />
      <ManagingDirector lang={lang} />
      <Expertise lang={lang} />
      <Credentials />
      <Footer lang={lang} />
    </main>
  )
}
