import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/sections/Footer'
import PaintCalculator from '@/components/paint-calculator/PaintCalculator'
import { getLocale } from '@/lib/i18n/server'
import { localeAlternates } from '@/lib/i18n/metadata'
import { paintCalculator } from '@/lib/i18n/dictionaries/paintCalculator'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLocale(params)
  const t = paintCalculator[lang].meta
  return {
    title: t.title,
    description: t.description,
    alternates: localeAlternates(lang, '/paint-calculator'),
  }
}

export default async function PaintCalculatorPage({ params }: Props) {
  const lang = await getLocale(params)
  const t = paintCalculator[lang].hero
  return (
    <>
      <Navbar />
      <main style={{ background: '#040D1A' }} className="text-white">
        <section className="relative overflow-hidden pt-28 sm:pt-32 pb-10 sm:pb-14">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #040D1A 0%, #0D1B45 50%, #040D1A 100%)' }} />
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full border mb-5"
              style={{
                fontSize: 'clamp(9px, 2vw, 11px)',
                borderColor: 'rgba(245,166,35,0.35)',
                background: 'rgba(245,166,35,0.08)',
                color: '#F5A623',
                letterSpacing: '2px',
                fontFamily: 'var(--font-poppins)',
                fontWeight: 600,
                textTransform: 'uppercase',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#F5A623' }} />
              {t.eyebrow}
            </div>
            <h1 className="font-sans font-black leading-[0.95]" style={{ fontSize: 'clamp(28px, 4.5vw, 52px)' }}>
              {t.title}
            </h1>
            <p className="font-sans text-sm sm:text-base mt-4 max-w-2xl leading-relaxed" style={{ color: '#8899AE' }}>
              {t.intro}
            </p>
          </div>
        </section>

        <section className="pb-20 sm:pb-28" style={{ background: '#FAFAF8' }}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
            <PaintCalculator />
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  )
}
