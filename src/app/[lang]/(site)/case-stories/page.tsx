import type { Metadata } from 'next'
import { Anchor, Factory, Zap, ArrowRight, MapPin, Calendar } from 'lucide-react'
import ProjectImageGallery from '@/components/ProjectImageGallery'
import Navbar from '@/components/Navbar'
import Footer from '@/components/sections/Footer'
import { getLocale } from '@/lib/i18n/server'
import { localeAlternates } from '@/lib/i18n/metadata'
import { localePath } from '@/lib/i18n/config'
import { caseStoriesPage, type ProjectKey } from '@/lib/i18n/dictionaries/caseStories'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLocale(params)
  const t = caseStoriesPage[lang].meta
  return {
    title: t.title,
    description: t.description,
    alternates: localeAlternates(lang, '/case-stories'),
  }
}

// Non-text project data; titles, dates, descriptions and specs come from the dictionary.
type ProjectMeta = { number: ProjectKey; images?: string[] }

const marineProjects: ProjectMeta[] = [
  {
    number: '01',
    images: [
      '/case-stories/project-01/FH1.jpeg',
      '/case-stories/project-01/FH2.jpeg',
      '/case-stories/project-01/FH3.jpeg',
      '/case-stories/project-01/FH4.jpeg',
      '/case-stories/project-01/FH5.jpeg',
      '/case-stories/project-01/FH6.jpeg',
      '/case-stories/project-01/FH7.jpeg',
      '/case-stories/project-01/FH8.jpeg',
      '/case-stories/project-01/FH9.jpeg',
      '/case-stories/project-01/FH10.jpeg',
      '/case-stories/project-01/FH11.jpeg',
      '/case-stories/project-01/FH12.jpeg',
      '/case-stories/project-01/FH13.jpeg',
    ],
  },
  {
    number: '02',
    images: [
      '/case-stories/project-02/HB1.jpeg',
      '/case-stories/project-02/HB2.jpeg',
      '/case-stories/project-02/HB3.jpeg',
      '/case-stories/project-02/HB4.jpeg',
    ],
  },
  { number: '03' },
  {
    number: '04',
    images: [
      '/case-stories/project-03/KS1.jpeg',
      '/case-stories/project-03/KS2.jpeg',
      '/case-stories/project-03/KS3.jpeg',
      '/case-stories/project-03/KS4.jpeg',
      '/case-stories/project-03/KS5.jpeg',
    ],
  },
  {
    number: '05',
    images: [
      '/case-stories/project-04/KF1.jpeg',
      '/case-stories/project-04/KF2.jpeg',
      '/case-stories/project-04/KF3.jpeg',
      '/case-stories/project-04/KF4.jpeg',
      '/case-stories/project-04/KF5.jpeg',
    ],
  },
  {
    number: '06',
    images: [
      '/case-stories/project-05/SVHT1.jpeg',
      '/case-stories/project-05/SVHT2.jpeg',
      '/case-stories/project-05/SVHT3.jpeg',
      '/case-stories/project-05/SVHT4.jpeg',
      '/case-stories/project-05/SVHT5.jpeg',
      '/case-stories/project-05/SVHT6.jpeg',
      '/case-stories/project-05/SVHT7.jpeg',
    ],
  },
  {
    number: '07',
    images: [
      '/case-stories/project-06/MVN1.jpeg',
      '/case-stories/project-06/MVN2.jpeg',
      '/case-stories/project-06/MVN3.jpeg',
      '/case-stories/project-06/MVN4.jpeg',
    ],
  },
  {
    number: '08',
    images: [
      '/case-stories/project-07/FTB1.jpeg',
      '/case-stories/project-07/FTB2.jpeg',
      '/case-stories/project-07/FTB3.jpeg',
      '/case-stories/project-07/FTB4.jpeg',
      '/case-stories/project-07/FTB5.jpeg',
      '/case-stories/project-07/FTB6.jpeg',
      '/case-stories/project-07/FTB7.jpeg',
    ],
  },
  { number: '09' },
  {
    number: '10',
    images: [
      '/case-stories/project-08/MPV1.jpeg',
      '/case-stories/project-08/MPV3.jpeg',
      '/case-stories/project-08/MPV4.jpeg',
      '/case-stories/project-08/MPV5.jpeg',
    ],
  },
  {
    number: '11',
    images: [
      '/case-stories/project-09/KRA1.jpeg',
      '/case-stories/project-09/KRA2.jpeg',
    ],
  },
]

const industrialProjects: ProjectMeta[] = [
  { number: '12' },
  { number: '13' },
  { number: '14' },
  { number: '15' },
]

const summaryStats = [
  { value: '16', key: 'documented', color: '#F5A623' },
  { value: '11', key: 'marine', color: '#0070C0' },
  { value: '4', key: 'industrial', color: '#F5A623' },
  { value: '3', key: 'countries', color: '#0070C0' },
] as const

const capabilityStyles = [
  { iconColor: '#0070C0', iconBg: 'rgba(0,112,192,0.08)' },
  { iconColor: '#F5A623', iconBg: 'rgba(245,166,35,0.10)' },
  { iconColor: '#0070C0', iconBg: 'rgba(0,112,192,0.08)' },
  { iconColor: '#F5A623', iconBg: 'rgba(245,166,35,0.10)' },
]

export default async function CaseStoriesPage({ params }: Props) {
  const lang = await getLocale(params)
  const t = caseStoriesPage[lang]
  const withText = (list: ProjectMeta[]) => list.map((m) => ({ ...m, ...t.projects[m.number] }))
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

            {/* Summary stats */}
            <div className="flex flex-wrap gap-8 sm:gap-12 mt-10 pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              {summaryStats.map((s) => (
                <div key={s.key}>
                  <span className="font-sans font-black block" style={{ fontSize: 'clamp(22px, 3vw, 30px)', color: s.color }}>{s.value}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: '#6B7A99' }}>{t.header.stats[s.key]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section 1: Marine ── */}
        <section className="py-14 sm:py-20 lg:py-28 relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, #07111F, #0a1628)' }} />
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,112,192,0.3), transparent)' }} />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-10 sm:mb-14">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(0,112,192,0.15)' }}>
                <Anchor size={20} className="text-blue" />
              </div>
              <div className="flex items-center gap-3">
                <div className="h-px w-6 rounded-full" style={{ background: '#F5A623' }} />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.sections.marineEyebrow}</p>
                  <h2 className="font-sans font-black text-white" style={{ fontSize: 'clamp(22px, 3.5vw, 38px)' }}>
                    {t.sections.marineTitle}
                  </h2>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {withText(marineProjects).map((p) => (
                <div
                  key={p.number}
                  className="group rounded-2xl border border-white/[0.08] hover:border-gold/35 bg-white/[0.03] hover:shadow-[0_8px_32px_rgba(245,166,35,0.06)] transition-all duration-300 overflow-hidden flex flex-col cursor-default"
                >
                  {p.images && p.images.length > 0 && (
                    <ProjectImageGallery images={p.images} title={p.title} />
                  )}
                  <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, #F5A623, rgba(0,112,192,0.5))' }} />
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono font-black text-2xl" style={{ color: 'rgba(245,166,35,0.18)' }}>{p.number}</span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider" style={{ background: 'rgba(0,112,192,0.12)', color: '#0070C0' }}>
                        {p.tag}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <div className="flex items-center gap-1.5 text-[11px]" style={{ color: '#6B7A99' }}>
                        <Calendar size={11} />
                        <span>{p.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px]" style={{ color: '#6B7A99' }}>
                        <MapPin size={11} />
                        <span>{p.location}</span>
                      </div>
                    </div>

                    <h3 className="font-sans font-black text-white text-base sm:text-lg leading-snug">{p.title}</h3>
                    <p className="font-sans text-sm leading-relaxed mt-3 flex-1" style={{ color: '#6B7A99' }}>{p.description}</p>

                    {p.specs.length > 0 && (
                      <div className="mt-4 pt-4 space-y-1.5" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                        {p.specs.map((s) => (
                          <div key={s.label} className="flex gap-2 text-xs">
                            <span className="font-bold shrink-0" style={{ color: '#F5A623' }}>{s.label}:</span>
                            <span style={{ color: '#6B7A99' }}>{s.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section 2: Industrial ── */}
        <section className="py-14 sm:py-20 lg:py-28 relative overflow-hidden" style={{ background: '#FAFAF8' }}>
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, #F5A623, #0070C0)' }} />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-10 sm:mb-14">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(245,166,35,0.12)' }}>
                <Factory size={20} style={{ color: '#F5A623' }} />
              </div>
              <div className="flex items-center gap-3">
                <div className="h-px w-6 rounded-full" style={{ background: '#F5A623' }} />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.sections.industrialEyebrow}</p>
                  <h2 className="font-sans font-black" style={{ fontSize: 'clamp(22px, 3.5vw, 38px)', color: '#1A2B5E' }}>
                    {t.sections.industrialTitle}
                  </h2>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {withText(industrialProjects).map((p) => (
                <div
                  key={p.number}
                  className="group rounded-2xl border bg-white hover:shadow-[0_8px_40px_rgba(26,43,94,0.09)] hover:border-gold/40 transition-all duration-300 overflow-hidden flex flex-col cursor-default"
                  style={{ borderColor: 'rgba(26,43,94,0.09)' }}
                >
                  {p.images && p.images.length > 0 && (
                    <ProjectImageGallery images={p.images} title={p.title} />
                  )}
                  <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, #F5A623, rgba(0,112,192,0.5))' }} />
                  <div className="p-5 sm:p-7 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono font-black text-2xl" style={{ color: 'rgba(26,43,94,0.12)' }}>{p.number}</span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider" style={{ background: 'rgba(245,166,35,0.10)', color: '#B45309' }}>
                        {p.tag}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <div className="flex items-center gap-1.5 text-[11px]" style={{ color: '#8899AE' }}>
                        <Calendar size={11} />
                        <span>{p.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px]" style={{ color: '#8899AE' }}>
                        <MapPin size={11} />
                        <span>{p.location}</span>
                      </div>
                    </div>

                    <h3 className="font-sans font-black text-base sm:text-lg leading-snug" style={{ color: '#1A2B5E' }}>{p.title}</h3>
                    <p className="font-sans text-sm leading-relaxed mt-3 flex-1" style={{ color: '#6B7A99' }}>{p.description}</p>

                    {p.specs.length > 0 && (
                      <div className="mt-4 pt-4 space-y-1.5" style={{ borderTop: '1px solid rgba(26,43,94,0.07)' }}>
                        {p.specs.map((s) => (
                          <div key={s.label} className="flex gap-2 text-xs">
                            <span className="font-bold shrink-0" style={{ color: '#F5A623' }}>{s.label}:</span>
                            <span style={{ color: '#6B7A99' }}>{s.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section 3: Technology ── */}
        <section className="py-14 sm:py-20 lg:py-28 relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #07111F, #0D1B45)' }} />
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,212,180,0.3), transparent)' }} />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-10 sm:mb-14">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(0,212,180,0.12)' }}>
                <Zap size={20} style={{ color: '#00D4B4' }} />
              </div>
              <div className="flex items-center gap-3">
                <div className="h-px w-6 rounded-full" style={{ background: '#F5A623' }} />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.sections.technologyEyebrow}</p>
                  <h2 className="font-sans font-black text-white" style={{ fontSize: 'clamp(22px, 3.5vw, 38px)' }}>
                    {t.sections.technologyTitle}
                  </h2>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, #00D4B4, #0070C0)' }} />
              <div className="p-7 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="font-mono font-black text-2xl" style={{ color: 'rgba(0,212,180,0.20)' }}>16</span>
                  <span className="inline-flex items-center px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider" style={{ background: 'rgba(0,212,180,0.10)', color: '#00D4B4' }}>
                    {t.technology.tag}
                  </span>
                </div>
                <h3 className="font-sans font-black text-white" style={{ fontSize: 'clamp(20px, 3vw, 32px)' }}>
                  {t.technology.title}
                </h3>
                <p className="font-sans text-sm sm:text-[15px] leading-relaxed mt-4 max-w-2xl" style={{ color: '#6B7A99' }}>
                  {t.technology.body}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
                  {t.technology.stats.map((stat) => (
                    <div key={stat.label} className="rounded-xl p-4 border border-white/[0.08] text-center" style={{ background: 'rgba(255,255,255,0.04)' }}>
                      <span className="font-sans font-black block" style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', color: '#00D4B4' }}>{stat.value}</span>
                      <span className="font-mono text-[10px] uppercase tracking-widest mt-1 block" style={{ color: '#6B7A99' }}>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Capability Summary ── */}
        <section className="py-14 sm:py-20 relative overflow-hidden" style={{ background: '#FAFAF8' }}>
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, #F5A623, #0070C0, #00D4B4)' }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8 rounded-full" style={{ background: '#F5A623' }} />
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.capability.eyebrow}</p>
            </div>
            <h2 className="font-sans font-black mb-10 sm:mb-12" style={{ fontSize: 'clamp(24px, 4vw, 44px)', color: '#1A2B5E' }}>
              {t.capability.titleLead}<span style={{ color: '#0070C0' }}>{t.capability.titleAccent}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {t.capability.cards.map((card, i) => ({ ...card, ...capabilityStyles[i] })).map((c) => (
                <div key={c.label} className="rounded-2xl p-5 sm:p-6 border bg-white hover:shadow-[0_4px_24px_rgba(26,43,94,0.08)] hover:border-gold/35 transition-all duration-300" style={{ borderColor: 'rgba(26,43,94,0.09)' }}>
                  <div className="w-2 h-6 rounded-full mb-4" style={{ background: c.iconColor }} />
                  <h3 className="font-sans font-black text-base" style={{ color: '#1A2B5E' }}>{c.label}</h3>
                  <p className="font-sans text-sm leading-relaxed mt-2" style={{ color: '#6B7A99' }}>{c.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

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
            <a href={localePath(lang, '/contact')} className="mt-7 inline-flex items-center gap-2 rounded-lg px-8 py-4 text-sm font-black tracking-widest uppercase cursor-pointer transition-all duration-200" style={{ background: '#F5A623', color: '#0D1B4B', boxShadow: '0 0 28px rgba(245,166,35,0.25)' }}>
              {t.cta.button} <ArrowRight size={16} />
            </a>
          </div>
        </section>

      </main>
      <Footer lang={lang} />
    </>
  )
}
