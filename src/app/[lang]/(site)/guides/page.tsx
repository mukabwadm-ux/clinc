import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/sections/Footer'
import { getGuides } from '@/lib/guides/guides'
import PostCard from '@/components/blog/PostCard'
import { listPosts } from '@/lib/blog/queries'
import { getLocale } from '@/lib/i18n/server'
import { localeAlternates } from '@/lib/i18n/metadata'
import { localePath } from '@/lib/i18n/config'
import { guidesPage } from '@/lib/i18n/dictionaries/guides'

export const revalidate = 600

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLocale(params)
  const t = guidesPage[lang].index.meta
  return {
    title: t.title,
    description: t.description,
    alternates: localeAlternates(lang, '/guides'),
  }
}

export default async function GuidesIndexPage({ params }: Props) {
  const lang = await getLocale(params)
  const t = guidesPage[lang].index
  const { posts: latest } = await listPosts()
  return (
    <>
      <Navbar />
      <main style={{ background: '#040D1A' }} className="text-white">
        <section className="relative overflow-hidden pt-28 sm:pt-32 pb-12 sm:pb-16">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {getGuides(lang).map((guide) => (
                <Link
                  key={guide.slug}
                  href={localePath(lang, `/guides/${guide.slug}`)}
                  className="group rounded-2xl border bg-white p-6 sm:p-7 cursor-pointer transition-all duration-200 hover:shadow-[0_8px_32px_rgba(26,43,94,0.09)] hover:border-gold/30"
                  style={{ borderColor: 'rgba(26,43,94,0.10)' }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(245,166,35,0.10)' }}>
                      <BookOpen size={16} style={{ color: '#F5A623' }} />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: '#8899AE' }}>{guide.category}</span>
                  </div>
                  <h2 className="font-sans font-black text-lg mb-2" style={{ color: '#1A2B5E' }}>{guide.title}</h2>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: '#6B7A99' }}>{guide.description}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest transition-colors group-hover:text-blue" style={{ color: '#0070C0' }}>
                    {t.readGuide} <ArrowRight size={13} />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-16 sm:mt-20">
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-px w-8 rounded-full" style={{ background: '#F5A623' }} />
                    <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.insights}</p>
                  </div>
                  <h2 className="font-sans font-black leading-tight" style={{ fontSize: 'clamp(22px, 3vw, 32px)', color: '#1A2B5E' }}>
                    {t.blogHeading}
                  </h2>
                </div>
                <Link href={localePath(lang, '/blog')} className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest cursor-pointer shrink-0" style={{ color: '#0070C0' }}>
                  {t.viewAll} <ArrowRight size={13} />
                </Link>
              </div>
              {latest.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {latest.slice(0, 3).map((post) => <PostCard key={post.id} post={post} lang={lang} headingLevel="h3" />)}
                </div>
              ) : (
                <p className="text-sm" style={{ color: '#6B7A99' }}>
                  {t.noPosts}
                </p>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  )
}
