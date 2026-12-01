import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Layers, ShieldCheck } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/sections/Footer'
import { getMarineGuide } from '@/lib/guides/marine-paint-systems'
import { productSlug } from '@/lib/guides/product-links'
import { HoverLinkChip } from '@/components/guides/HoverLinkChip'
import { GuideImage } from '@/components/guides/GuideImage'
import { getLocale } from '@/lib/i18n/server'
import { localeAlternates } from '@/lib/i18n/metadata'
import { localePath, type Locale } from '@/lib/i18n/config'
import { guidesPage } from '@/lib/i18n/dictionaries/guides'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLocale(params)
  const t = guidesPage[lang].marine.meta
  return {
    title: t.title,
    description: t.description,
    alternates: localeAlternates(lang, '/guides/marine-paint-systems'),
  }
}

/** A product name, linked to its /products page when one exists — plain text otherwise. */
function ProductChip({ name, background, color, lang }: { name: string; background: string; color: string; lang: Locale }) {
  const slug = productSlug(name)
  const className = 'text-xs font-medium px-2.5 py-1 rounded-full transition-colors'
  if (slug) {
    return (
      <HoverLinkChip href={localePath(lang, `/products/${slug}`)} style={{ background, color }} className={className}>
        {name}
      </HoverLinkChip>
    )
  }
  return (
    <span className={className} style={{ background, color }}>
      {name}
    </span>
  )
}

export default async function MarinePaintSystemsGuidePage({ params }: Props) {
  const lang = await getLocale(params)
  const t = guidesPage[lang].marine
  const { shipAreas, tanks, cargoHolds, biocideTable, antifoulingLadder } = getMarineGuide(lang)
  return (
    <>
      <Navbar />
      <main style={{ background: '#040D1A' }} className="text-white">
        {/* Hero */}
        <section className="relative overflow-hidden pt-28 sm:pt-32 pb-12 sm:pb-16">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #040D1A 0%, #0D1B45 50%, #040D1A 100%)' }} />
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href={localePath(lang, '/guides')} className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide mb-6 cursor-pointer transition-colors hover:text-white" style={{ color: '#8899AE' }}>
              <ArrowLeft size={13} /> {t.allGuides}
            </Link>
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

        {/* Ship areas */}
        <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden" style={{ background: '#FAFAF8' }}>
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, #F5A623, #0070C0, #00D4B4)' }} />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8 rounded-full" style={{ background: '#F5A623' }} />
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.areas.eyebrow}</p>
            </div>
            <h2 className="font-sans font-black leading-tight mb-10" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', color: '#1A2B5E' }}>
              {t.areas.heading}
            </h2>

            <div className="space-y-6">
              {shipAreas.map((area) => (
                <div key={area.id} className="rounded-2xl border bg-white p-6 sm:p-7" style={{ borderColor: 'rgba(26,43,94,0.10)' }}>
                  <div className="flex items-start gap-3 mb-2">
                    <Layers size={18} className="mt-0.5 shrink-0" style={{ color: '#F5A623' }} />
                    <div>
                      <h3 className="font-sans font-black text-lg" style={{ color: '#1A2B5E' }}>{area.title}</h3>
                      <p className="text-sm mt-1 leading-relaxed" style={{ color: '#6B7A99' }}>{area.priorities}</p>
                    </div>
                  </div>

                  <GuideImage
                    src={`/guides/marine-paint-systems/${area.id}.jpg`}
                    alt={t.areas.imageAlt(area.title)}
                    className="mt-4"
                  />

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {area.systems.map((sys) => (
                      <div key={sys.label} className="rounded-xl p-4" style={{ background: '#FAFAF8', border: '1px solid rgba(26,43,94,0.08)' }}>
                        <p className="font-mono text-[10px] uppercase tracking-[2px]" style={{ color: '#0070C0' }}>{sys.label}</p>
                        <p className="text-sm font-bold mt-1.5" style={{ color: '#1A2B5E' }}>{sys.spec}</p>
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {sys.products.map((p) => (
                            <ProductChip key={p} name={p} background="rgba(26,43,94,0.06)" color="#1A2B5E" lang={lang} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {area.followUp && (
                    <p className="text-sm mt-4 font-semibold" style={{ color: '#8899AE' }}>{area.followUp}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tanks */}
        <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #040D1A 0%, #0D1B45 60%, #040D1A 100%)' }} />
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8 rounded-full" style={{ background: '#F5A623' }} />
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.tanks.eyebrow}</p>
            </div>
            <h2 className="font-sans font-black mb-6" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)' }}>
              {t.tanks.heading}
            </h2>
            <GuideImage
              src="/guides/marine-paint-systems/tanks-compartments.jpg"
              alt={t.tanks.imageAlt}
              className="mb-8"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tanks.map((tank) => (
                <div key={tank.name} className="rounded-xl p-5 border border-white/[0.08]" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <p className="font-sans font-black text-sm">{tank.name}</p>
                  {tank.spec && <p className="text-xs mt-1" style={{ color: '#F5A623' }}>{tank.spec}</p>}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {tank.products.map((p) => (
                      <ProductChip key={p} name={p} background="rgba(255,255,255,0.06)" color="#8899AE" lang={lang} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cargo Holds */}
        <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden" style={{ background: '#FAFAF8' }}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8 rounded-full" style={{ background: '#F5A623' }} />
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.cargo.eyebrow}</p>
            </div>
            <h2 className="font-sans font-black leading-tight mb-4" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', color: '#1A2B5E' }}>
              {t.cargo.heading}
            </h2>
            <p className="text-sm sm:text-base max-w-2xl mb-10" style={{ color: '#6B7A99' }}>
              {t.cargo.intro}
            </p>
            <GuideImage
              src="/guides/marine-paint-systems/cargo-holds.jpg"
              alt={t.cargo.imageAlt}
              className="mb-8"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cargoHolds.map((c) => (
                <div key={c.vesselType} className="rounded-xl p-5 border bg-white" style={{ borderColor: 'rgba(26,43,94,0.10)' }}>
                  <p className="font-sans font-black text-sm" style={{ color: '#1A2B5E' }}>{c.vesselType}</p>
                  <p className="text-xs font-semibold mt-1" style={{ color: '#0070C0' }}>{c.driver}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {c.products.map((p) => (
                      <ProductChip key={p} name={p} background="rgba(26,43,94,0.06)" color="#1A2B5E" lang={lang} />
                    ))}
                  </div>
                  {c.note && <p className="text-xs mt-3" style={{ color: '#8899AE' }}>{c.note}</p>}
                </div>
              ))}
            </div>
            <p className="text-xs mt-6" style={{ color: '#8899AE' }}>
              {t.cargo.footnote}
            </p>
          </div>
        </section>

        {/* Antifouling deep dive */}
        <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #040D1A 0%, #0D1B45 60%, #040D1A 100%)' }} />
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8 rounded-full" style={{ background: '#F5A623' }} />
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.antifouling.eyebrow}</p>
            </div>
            <h2 className="font-sans font-black mb-4" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)' }}>
              {t.antifouling.heading}
            </h2>
            <p className="text-sm sm:text-base max-w-2xl mb-10" style={{ color: '#8899AE' }}>
              {t.antifouling.intro}
            </p>

            {/* Biocide table */}
            <div className="overflow-x-auto rounded-xl border border-white/[0.08] mb-14">
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                    <th className="text-left font-mono text-[10px] uppercase tracking-wider px-4 py-3" style={{ color: '#8899AE' }}>{t.antifouling.foulingType}</th>
                    <th className="text-left font-mono text-[10px] uppercase tracking-wider px-4 py-3" style={{ color: '#8899AE' }}>{t.antifouling.highEffect}</th>
                    <th className="text-left font-mono text-[10px] uppercase tracking-wider px-4 py-3" style={{ color: '#8899AE' }}>{t.antifouling.mediumEffect}</th>
                  </tr>
                </thead>
                <tbody>
                  {biocideTable.map((row, i) => (
                    <tr key={row.type} style={{ borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.08)' }}>
                      <td className="px-4 py-3 font-bold" style={{ color: 'white' }}>{row.type}</td>
                      <td className="px-4 py-3" style={{ color: '#F5A623' }}>{row.high.join(', ')}</td>
                      <td className="px-4 py-3" style={{ color: '#8899AE' }}>{row.medium.join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* NAT vs Rosin */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14">
              <div className="rounded-xl p-6 border border-white/[0.08]" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <p className="font-sans font-black text-sm mb-2" style={{ color: '#00D4B4' }}>{t.antifouling.natTitle}</p>
                <p className="text-sm leading-relaxed" style={{ color: '#8899AE' }}>
                  {t.antifouling.natBody}
                </p>
                <GuideImage
                  src="/guides/marine-paint-systems/nat-technology.jpg"
                  alt={t.antifouling.natImageAlt}
                  className="mt-4"
                />
              </div>
              <div className="rounded-xl p-6 border border-white/[0.08]" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <p className="font-sans font-black text-sm mb-2" style={{ color: '#0070C0' }}>{t.antifouling.rosinTitle}</p>
                <p className="text-sm leading-relaxed" style={{ color: '#8899AE' }}>
                  {t.antifouling.rosinBody}
                </p>
                <GuideImage
                  src="/guides/marine-paint-systems/rosin-technology.jpg"
                  alt={t.antifouling.rosinImageAlt}
                  className="mt-4"
                />
              </div>
            </div>

            {/* Globic 9000 feature */}
            <div className="rounded-2xl p-6 sm:p-8 mb-6" style={{ background: 'linear-gradient(135deg, rgba(245,166,35,0.10), rgba(0,112,192,0.06))', border: '1px solid rgba(245,166,35,0.25)' }}>
              <div className="flex items-start gap-3 mb-4">
                <ShieldCheck size={20} style={{ color: '#F5A623' }} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[2px]" style={{ color: '#F5A623' }}>{t.antifouling.featured}</p>
                  <h3 className="font-sans font-black text-xl mt-1">{t.antifouling.globicTitle}</h3>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[2fr_1fr] gap-6 items-start">
                <div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm" style={{ color: '#D6DCE8' }}>
                    {t.antifouling.globicPoints.map((point) => (
                      <li key={point}>• {point}</li>
                    ))}
                  </ul>
                  <p className="text-xs mt-4" style={{ color: '#8899AE' }}>
                    {t.antifouling.globicNote}
                  </p>
                </div>
                <GuideImage
                  src="/guides/marine-paint-systems/globic-9000.jpg"
                  alt={t.antifouling.globicImageAlt}
                  aspect="aspect-square"
                />
              </div>
            </div>

            {/* Microfibre technology comparison */}
            <div className="grid grid-cols-2 gap-3 mb-14">
              <GuideImage
                src="/guides/marine-paint-systems/microfibre-with-fibres.jpg"
                alt={t.antifouling.withFibresAlt}
                aspect="aspect-square"
              />
              <GuideImage
                src="/guides/marine-paint-systems/microfibre-without-fibres.jpg"
                alt={t.antifouling.withoutFibresAlt}
                aspect="aspect-square"
              />
            </div>

            {/* Performance ladder */}
            <p className="font-mono text-[10px] uppercase tracking-[2px] mb-4" style={{ color: '#8899AE' }}>{t.antifouling.ladderHeading}</p>
            <div className="space-y-3">
              {antifoulingLadder.map((tier) => (
                <div key={tier.months} className="rounded-xl p-4 sm:p-5 border border-white/[0.08]" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: '#6B7A99' }}>{tier.months}</p>
                  <div className="flex flex-wrap gap-2">
                    {tier.products.map((p) => {
                      const slug = productSlug(p.name)
                      const className = 'inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors'
                      const style = p.featured
                        ? { background: '#F5A623', color: '#0D1B4B' }
                        : { background: 'rgba(255,255,255,0.06)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }
                      const content = (
                        <>
                          {p.name}
                          <span style={{ opacity: 0.7, fontWeight: 500 }}>· {p.tech}</span>
                        </>
                      )
                      return slug ? (
                        <HoverLinkChip key={p.name} href={localePath(lang, `/products/${slug}`)} style={style} className={className}>
                          {content}
                        </HoverLinkChip>
                      ) : (
                        <span key={p.name} className={className} style={style}>
                          {content}
                        </span>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-20 lg:py-24 text-center relative overflow-hidden" style={{ background: '#FAFAF8' }}>
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <h2 className="font-sans font-black" style={{ fontSize: 'clamp(24px, 4vw, 40px)', color: '#1A2B5E' }}>
              {t.cta.headingLead}<span style={{ color: '#F5A623' }}>{t.cta.headingAccent}</span>
            </h2>
            <p className="font-sans text-sm sm:text-base leading-relaxed mt-4" style={{ color: '#6B7A99' }}>
              {t.cta.body}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-7">
              <Link href={localePath(lang, '/contact')} className="inline-flex items-center gap-2 rounded-lg px-8 py-4 text-sm font-black tracking-widest uppercase cursor-pointer transition-all duration-200" style={{ background: '#F5A623', color: '#0D1B4B', boxShadow: '0 0 28px rgba(245,166,35,0.25)' }}>
                {t.cta.contact} <ArrowRight size={16} />
              </Link>
              <Link href={localePath(lang, '/paint-calculator')} className="inline-flex items-center gap-2 rounded-lg px-8 py-4 text-sm font-bold tracking-widest uppercase cursor-pointer transition-all duration-200 hover:opacity-80" style={{ border: '1px solid rgba(26,43,94,0.20)', color: '#1A2B5E' }}>
                {t.cta.calculator} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  )
}
