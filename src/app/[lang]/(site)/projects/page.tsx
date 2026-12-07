import type { Metadata } from 'next'
import { ArrowRight, Calculator, ClipboardList, Cylinder, DraftingCompass, PaintRoller, type LucideIcon } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/sections/Footer'
import ProjectImageGallery from '@/components/ProjectImageGallery'
import { getLocale } from '@/lib/i18n/server'
import { localeAlternates } from '@/lib/i18n/metadata'
import { localePath } from '@/lib/i18n/config'
import { projectsPage, type ProjectSectionKey } from '@/lib/i18n/dictionaries/projects'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLocale(params)
  const t = projectsPage[lang].meta
  return {
    title: t.title,
    description: t.description,
    alternates: localeAlternates(lang, '/projects'),
  }
}

// Non-text section data. Text comes from the dictionary.
// To add photos, put them in public/projects/<anchor>/ and list them here,
// e.g. images: ['/projects/tanks/tank-1.jpg', '/projects/tanks/tank-2.jpg'].
type SectionMeta = {
  key: ProjectSectionKey
  anchor: string
  icon: LucideIcon
  accent: string
  accentBg: string
  theme: 'dark' | 'light'
  images: string[]
}

const sections: SectionMeta[] = [
  { key: 'tanks', anchor: 'tanks', icon: Cylinder, accent: '#0070C0', accentBg: 'rgba(0,112,192,0.15)', theme: 'dark', images: [] },
  { key: 'design', anchor: 'design', icon: DraftingCompass, accent: '#F5A623', accentBg: 'rgba(245,166,35,0.12)', theme: 'light', images: [] },
  { key: 'specification', anchor: 'specification', icon: ClipboardList, accent: '#00D4B4', accentBg: 'rgba(0,212,180,0.12)', theme: 'dark', images: [] },
  { key: 'supplyApply', anchor: 'supply-and-apply', icon: PaintRoller, accent: '#F5A623', accentBg: 'rgba(245,166,35,0.12)', theme: 'light', images: [] },
]

export default async function ProjectsPage({ params }: Props) {
  const lang = await getLocale(params)
  const t = projectsPage[lang]

  return (
    <>
      <Navbar />
      <main className="min-h-screen text-white" style={{ background: '#040D1A' }}>

        {/* ── Page Header ── */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #040D1A 0%, #0D1B45 50%, #040D1A 100%)' }} />
          <div className="absolute -top-20 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.07) 0%, transparent 70%)', filter: 'blur(60px)' }} />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 pb-14 sm:pb-20">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8 rounded-full" style={{ background: '#F5A623' }} />
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.header.eyebrow}</p>
            </div>
            <h1 className="font-sans font-black text-white leading-[0.92]" style={{ fontSize: 'clamp(36px, 6vw, 80px)' }}>
              {t.header.titleLead}<span className="text-blue">{t.header.titleAccent}</span>
            </h1>
            <p className="font-sans text-base sm:text-lg mt-4 max-w-2xl leading-relaxed" style={{ color: '#6B7A99' }}>
              {t.header.intro}
            </p>
            <div className="w-14 h-0.5 mt-6 rounded-full" style={{ background: 'linear-gradient(90deg, #F5A623, #0070C0)' }} />

            {/* Subsection navigation */}
            <nav aria-label={t.header.jumpTo} className="mt-10 pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <p className="font-mono text-[10px] uppercase tracking-widest mb-4" style={{ color: '#6B7A99' }}>{t.header.jumpTo}</p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {sections.map((s, i) => {
                  const Icon = s.icon
                  return (
                    <a
                      key={s.key}
                      href={`#${s.anchor}`}
                      className="group flex items-center gap-3 rounded-xl px-4 py-3.5 border border-white/[0.08] hover:border-gold/40 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-200 cursor-pointer"
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: s.accentBg }}>
                        <Icon size={18} style={{ color: s.accent }} />
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] block" style={{ color: 'rgba(245,166,35,0.6)' }}>0{i + 1}</span>
                        <span className="font-sans font-bold text-sm text-white/85 group-hover:text-white leading-tight block">{t.sections[s.key].navLabel}</span>
                      </div>
                    </a>
                  )
                })}
              </div>
            </nav>
          </div>
        </section>

        {/* ── Subsections ── */}
        {sections.map((s) => {
          const c = t.sections[s.key]
          const Icon = s.icon
          const dark = s.theme === 'dark'
          const hasImages = s.images.length > 0
          const headingColor = dark ? '#FFFFFF' : '#1A2B5E'
          const cardClass = dark
            ? 'rounded-2xl border border-white/[0.08] hover:border-gold/35 bg-white/[0.03] transition-all duration-300'
            : 'rounded-2xl border bg-white hover:shadow-[0_4px_24px_rgba(26,43,94,0.08)] hover:border-gold/35 transition-all duration-300'
          const cardStyle = dark ? undefined : { borderColor: 'rgba(26,43,94,0.09)' }

          return (
            <section
              key={s.key}
              id={s.anchor}
              className="scroll-mt-20 py-14 sm:py-20 lg:py-28 relative overflow-hidden"
              style={dark ? undefined : { background: '#FAFAF8' }}
            >
              {dark ? (
                <>
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, #07111F, #0a1628)' }} />
                  <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(to right, transparent, ${s.accent}55, transparent)` }} />
                </>
              ) : (
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, #F5A623, #0070C0)' }} />
              )}

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section heading */}
                <div className="flex items-center gap-4 mb-8 sm:mb-10">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: s.accentBg }}>
                    <Icon size={20} style={{ color: s.accent }} />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-px w-6 rounded-full" style={{ background: '#F5A623' }} />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{c.eyebrow}</p>
                      <h2 className="font-sans font-black" style={{ fontSize: 'clamp(22px, 3.5vw, 38px)', color: headingColor }}>
                        {c.title}
                      </h2>
                    </div>
                  </div>
                </div>

                <div className={hasImages ? 'grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start' : ''}>
                  {/* Text */}
                  <div>
                    <p className="font-sans text-sm sm:text-base leading-relaxed max-w-3xl" style={{ color: dark ? '#8899AE' : '#6B7A99' }}>
                      {c.intro}
                    </p>

                    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mt-8 ${hasImages ? '' : 'lg:grid-cols-4'}`}>
                      {c.points.map((p, i) => (
                        <div key={p.title} className={`${cardClass} p-5 sm:p-6`} style={cardStyle}>
                          <span className="font-mono font-black text-xl block mb-3" style={{ color: dark ? 'rgba(245,166,35,0.25)' : 'rgba(26,43,94,0.14)' }}>
                            0{i + 1}
                          </span>
                          <h3 className="font-sans font-black text-base leading-snug" style={{ color: headingColor }}>{p.title}</h3>
                          <p className="font-sans text-sm leading-relaxed mt-2" style={{ color: '#6B7A99' }}>{p.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Photos */}
                  {hasImages && (
                    <div
                      className={dark ? 'rounded-2xl overflow-hidden border border-white/[0.08]' : 'rounded-2xl overflow-hidden border'}
                      style={dark ? undefined : { borderColor: 'rgba(26,43,94,0.09)' }}
                      aria-label={t.gallery.imagesLabel(c.title)}
                    >
                      <ProjectImageGallery
                        images={s.images}
                        title={c.title}
                        heightClass="h-[260px] sm:h-[380px] lg:h-[460px]"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, #F5A623, rgba(0,112,192,0.5))' }} />
                    </div>
                  )}
                </div>
              </div>
            </section>
          )
        })}

        {/* ── CTA ── */}
        <section className="py-14 sm:py-20 text-center relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #040D1A, #0D1B45, #040D1A)' }} />
          <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
              <p className="font-mono text-[10px] uppercase tracking-[3px]" style={{ color: '#6B7A99' }}>{t.cta.eyebrow}</p>
              <div className="h-px w-8 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
            </div>
            <h2 className="font-sans font-black text-white" style={{ fontSize: 'clamp(24px, 4vw, 42px)' }}>
              {t.cta.titleLead}<span style={{ color: '#F5A623' }}>{t.cta.titleAccent}</span>
            </h2>
            <p className="font-sans text-sm sm:text-base mt-4 leading-relaxed" style={{ color: '#6B7A99' }}>
              {t.cta.body}
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <a href={localePath(lang, '/contact')} className="inline-flex items-center gap-2 rounded-lg px-8 py-4 text-sm font-black tracking-widest uppercase cursor-pointer transition-all duration-200" style={{ background: '#F5A623', color: '#0D1B4B', boxShadow: '0 0 28px rgba(245,166,35,0.25)' }}>
                {t.cta.button} <ArrowRight size={16} />
              </a>
              <a href={localePath(lang, '/paint-calculator')} className="inline-flex items-center gap-2 rounded-lg px-6 py-4 text-sm font-bold cursor-pointer transition-colors duration-200 text-white/75 hover:text-white border border-white/15 hover:border-white/30">
                <Calculator size={16} /> {t.cta.secondary}
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer lang={lang} />
    </>
  )
}
