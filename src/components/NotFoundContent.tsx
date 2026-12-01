import Navbar from '@/components/Navbar'
import Footer from '@/components/sections/Footer'
import { localePath, type Locale } from '@/lib/i18n/config'
import { common } from '@/lib/i18n/dictionaries/common'

/** 404 body shared by app/global-not-found.tsx and app/[lang]/(site)/not-found.tsx. */
export default function NotFoundContent({ lang }: { lang: Locale }) {
  const t = common[lang].notFound
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] bg-dark pt-32 pb-24 flex items-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-mono text-sm tracking-[3px] mb-4" style={{ color: '#F5A623' }}>
            404
          </p>
          <h1 className="font-sans font-black text-white" style={{ fontSize: 'clamp(28px, 4.5vw, 48px)' }}>
            {t.title}
          </h1>
          <p className="font-sans text-base mt-4" style={{ color: '#8899AE' }}>
            {t.body}
          </p>
          <a
            href={localePath(lang, '/')}
            className="mt-8 inline-flex items-center font-sans bg-gold text-navy rounded-lg px-6 py-3 text-xs font-black tracking-widest uppercase hover:brightness-110 transition-all"
          >
            {t.home}
          </a>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  )
}
