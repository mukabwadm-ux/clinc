import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight, ShieldCheck, Star, Truck, Leaf, MapPin, Mail, Phone, CheckCircle2 } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Team from '@/components/sections/Team'
import Footer from '@/components/sections/Footer'
import { localePath } from '@/lib/i18n/config'
import { getLocale } from '@/lib/i18n/server'
import { localeAlternates } from '@/lib/i18n/metadata'
import { aboutPage } from '@/lib/i18n/dictionaries/about'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLocale(params)
  const t = aboutPage[lang].meta
  return {
    title: t.title,
    description: t.description,
    alternates: localeAlternates(lang, '/about'),
  }
}

// Text for values, pillars and stats comes from the dictionary, zipped by index.
const valueColors = ['#0070C0', '#F5A623', '#00D4B4', '#0070C0', '#F5A623']

const pillarIcons = [Star, ShieldCheck, Truck, Leaf]

const partners = [
  { name: 'Kenya Ports Authority', logo: '/partners/kenya-ports-authority.png' },
  { name: 'Kenya Shipyards Limited', logo: '/partners/kenya-shipyards.png' },
  { name: 'Ministry of Defence', logo: '/partners/ministry-of-defence.png' },
  { name: 'Tilenga Project in Uganda', logo: '/partners/tilenga-project.png' },
]

const statValues = [
  { value: '37%', color: '#F5A623' },
  { value: '2+', color: '#0070C0' },
  { value: 'EA', color: '#00D4B4' },
  { value: '100%', color: '#1A2B5E' },
]

export default async function AboutPage({ params }: Props) {
  const lang = await getLocale(params)
  const t = aboutPage[lang]
  const values = t.values.items.map((v, i) => ({ ...v, color: valueColors[i] }))
  const pillars = t.pillars.map((label, i) => ({ icon: pillarIcons[i], label }))
  const stats = statValues.map((s, i) => ({ ...s, label: t.stats[i] }))
  const whyUs = t.whyUs.items

  return (
    <>
      <Navbar />
      <main style={{ background: '#040D1A' }} className="text-white">

        {/* ── Hero ── */}
        <section className="relative min-h-[65vh] overflow-hidden flex items-center">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #040D1A 0%, #0D1B45 50%, #040D1A 100%)' }} />
          <div className="absolute -top-20 -left-40 w-[700px] h-[700px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(0,112,192,0.10) 0%, transparent 70%)', filter: 'blur(60px)' }} />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.09) 0%, transparent 70%)', filter: 'blur(80px)' }} />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-14 items-center w-full">

              {/* Left — text */}
              <div>
                {/* Eyebrow badge */}
                <div
                  className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full border mb-5 sm:mb-7"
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
                  {t.hero.eyebrow}
                </div>

                {/* Headline */}
                <h1 className="font-sans font-black text-white leading-[0.95]">
                  <span className="block" style={{ fontSize: 'clamp(27px, 4vw, 55px)' }}>
                    {t.hero.line1}
                  </span>
                  <span className="block mt-2" style={{ fontSize: 'clamp(21px, 2.94vw, 40px)' }}>
                    <span style={{ color: '#0070C0' }}>{t.hero.line2Accent}</span>{t.hero.line2Rest}
                  </span>
                </h1>

                <p className="font-sans font-black mt-3 leading-snug" style={{ fontSize: 'clamp(18px, 2.3vw, 25px)', color: '#F5A623' }}>
                  {t.hero.line3}
                </p>

                <p className="font-sans text-sm sm:text-base mt-5 sm:mt-7 max-w-xl leading-relaxed" style={{ color: '#8899AE' }}>
                  {t.hero.lead}
                </p>

                <div className="w-14 h-0.5 mt-6 rounded-full" style={{ background: 'linear-gradient(90deg, #F5A623, #0070C0)' }} />
              </div>

              {/* Right — hero image */}
              <div className="hidden lg:block w-full">
                <Image
                  src="/about-hero.jpg"
                  alt={t.hero.imageAlt}
                  width={640}
                  height={480}
                  className="w-full object-cover"
                  style={{ borderRadius: '20px', maxHeight: '340px' }}
                  priority
                />
              </div>

            </div>
          </div>
        </section>

        {/* ── Who We Are ── */}
        <section className="py-16 sm:py-20 lg:py-28 relative overflow-hidden" style={{ background: '#FAFAF8' }}>
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, #F5A623, #0070C0, #00D4B4)' }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-px w-8 rounded-full" style={{ background: '#F5A623' }} />
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.whoWeAre.eyebrow}</p>
                </div>
                <h2 className="font-sans font-black leading-tight" style={{ fontSize: 'clamp(28px, 4.5vw, 52px)', color: '#1A2B5E' }}>
                  {t.whoWeAre.titleLine1}<br /><span style={{ color: '#0070C0' }}>{t.whoWeAre.titleAccent}</span>
                </h2>
                <p className="font-sans text-sm sm:text-base leading-relaxed mt-5" style={{ color: '#6B7A99' }}>
                  {t.whoWeAre.body}
                </p>

                <div className="mt-8 space-y-5">
                  {t.whoWeAre.statements.map((item) => (
                    <div key={item.label} className="flex gap-4 items-start">
                      <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: '#F5A623' }} />
                      <div>
                        <p className="font-sans font-black text-sm" style={{ color: '#1A2B5E' }}>{item.label}</p>
                        <p className="font-sans text-sm leading-relaxed mt-1" style={{ color: '#6B7A99' }}>{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl p-5 sm:p-7 border bg-white hover:shadow-[0_4px_24px_rgba(26,43,94,0.08)] transition-all duration-300" style={{ borderColor: 'rgba(26,43,94,0.09)' }}>
                    <span className="font-sans font-black block leading-none" style={{ fontSize: 'clamp(32px, 5vw, 48px)', color: stat.color }}>{stat.value}</span>
                    <span className="font-sans text-xs uppercase tracking-widest mt-2 block" style={{ color: '#8899AE' }}>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Pillars strip ── */}
        <section className="py-10 sm:py-12" style={{ background: '#1A2B5E' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {pillars.map((p) => (
                <div key={p.label} className="flex items-center gap-3">
                  <p.icon size={20} style={{ color: '#F5A623' }} className="shrink-0" />
                  <span className="font-sans font-bold text-white text-sm sm:text-base">{p.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Hempel Partnership ── */}
        <section className="py-16 sm:py-20 lg:py-28 relative overflow-hidden" style={{ background: '#FAFAF8' }}>
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, #F5A623, #0070C0)' }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-px w-8 rounded-full" style={{ background: '#F5A623' }} />
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.principal.eyebrow}</p>
                </div>
                <h2 className="font-sans font-black leading-tight" style={{ fontSize: 'clamp(28px, 4.5vw, 52px)', color: '#1A2B5E' }}>
                  {t.principal.titleStart}<span style={{ color: '#0070C0' }}>{t.principal.titleAccent}</span>
                </h2>
                <p className="font-sans text-sm sm:text-base leading-relaxed mt-5" style={{ color: '#6B7A99' }}>
                  {t.principal.body}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {t.principal.ranges.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-medium" style={{ color: '#1A2B5E' }}>
                      <CheckCircle2 size={15} style={{ color: '#F5A623' }} className="shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-4 mt-8">
                  <a href="https://www.hempel.com/all-products" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-black tracking-widest uppercase cursor-pointer transition-all duration-200" style={{ background: '#F5A623', color: '#0D1B4B' }}>
                    {t.principal.productsCta} <ArrowRight size={14} />
                  </a>
                  <a href="https://www.hempel.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-bold tracking-widest uppercase cursor-pointer transition-all duration-200 hover:opacity-80" style={{ border: '1px solid rgba(26,43,94,0.20)', color: '#1A2B5E' }}>
                    {t.principal.globalCta} <ArrowRight size={14} />
                  </a>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="bg-white rounded-2xl p-8 sm:p-10 text-center" style={{ border: '1px solid rgba(245,166,35,0.15)', boxShadow: '0 8px 40px rgba(26,43,94,0.08)' }}>
                  <Image src="/hempel-distributor.jpg" alt={t.principal.badgeAlt} width={200} height={150} className="object-contain mx-auto" />
                  <p className="font-sans text-center text-xs font-semibold mt-4" style={{ color: '#8899AE' }}>{t.principal.badgeCaption}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Why Choose Us + Values ── */}
        <section className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #040D1A 0%, #0D1B45 60%, #040D1A 100%)' }} />
          <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.05) 0%, transparent 70%)', filter: 'blur(60px)' }} />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-px w-8 rounded-full" style={{ background: '#F5A623' }} />
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.whyUs.eyebrow}</p>
                </div>
                <h2 className="font-sans font-black text-white" style={{ fontSize: 'clamp(28px, 4.5vw, 52px)' }}>
                  {t.whyUs.titleStart}<span style={{ color: '#F5A623' }}>{t.whyUs.titleAccent}</span>
                </h2>
                <p className="font-sans text-sm sm:text-base mt-4 leading-relaxed max-w-lg" style={{ color: '#6B7A99' }}>
                  {t.whyUs.body}
                </p>
                <ul className="mt-8 space-y-4">
                  {whyUs.map((item, i) => (
                    <li key={item} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: i % 2 === 0 ? 'rgba(245,166,35,0.10)' : 'rgba(0,112,192,0.12)' }}>
                        <CheckCircle2 size={15} style={{ color: i % 2 === 0 ? '#F5A623' : '#0070C0' }} />
                      </div>
                      <span className="font-sans font-semibold text-white text-sm sm:text-base">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-px w-8 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[3px]" style={{ color: '#6B7A99' }}>{t.values.eyebrow}</p>
                </div>
                <h2 className="font-sans font-black text-white mb-6" style={{ fontSize: 'clamp(22px, 3vw, 36px)' }}>
                  {t.values.titleStart}<span style={{ color: '#0070C0' }}>{t.values.titleAccent}</span>
                </h2>
                <div className="space-y-3">
                  {values.map((v) => (
                    <div key={v.title} className="rounded-xl p-5 border border-white/[0.07] hover:border-white/20 transition-all duration-200" style={{ background: 'rgba(255,255,255,0.03)' }}>
                      <div className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: v.color }} />
                        <div>
                          <h3 className="font-sans font-black text-white text-sm sm:text-base">{v.title}</h3>
                          <p className="font-sans text-sm leading-relaxed mt-1" style={{ color: '#6B7A99' }}>{v.body}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Valued Customers & Partners ── */}
        <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden" style={{ background: '#FAFAF8' }}>
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, #F5A623, #0070C0, #00D4B4)' }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 sm:mb-14">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="h-px w-8 rounded-full" style={{ background: '#F5A623' }} />
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[3px]" style={{ color: '#F5A623' }}>{t.partners.eyebrow}</p>
                <div className="h-px w-8 rounded-full" style={{ background: '#F5A623' }} />
              </div>
              <h2 className="font-sans font-black" style={{ fontSize: 'clamp(24px, 4vw, 46px)', color: '#1A2B5E' }}>
                {t.partners.titleStart}<span style={{ color: '#0070C0' }}>{t.partners.titleAccent}</span>
              </h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {partners.map((p) => (
                <div
                  key={p.name}
                  className="rounded-2xl border flex items-center justify-center p-6 sm:p-8 hover:shadow-[0_8px_32px_rgba(26,43,94,0.09)] hover:border-gold/30 transition-all duration-300 relative overflow-hidden"
                  style={{ borderColor: 'rgba(26,43,94,0.09)', minHeight: '130px', background: '#edeef0' }}
                >
                  {/* Foreground logo — 10% bigger: 160→176, 80→88 */}
                  <Image
                    src={p.logo}
                    alt={p.name}
                    width={176}
                    height={88}
                    className="object-contain"
                    style={{ maxHeight: '88px', width: 'auto' }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Team ── */}
        <Team lang={lang} />

        {/* ── Contact strip ── */}
        <section className="py-12 sm:py-16 relative overflow-hidden" style={{ background: '#FAFAF8' }}>
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, #F5A623, #0070C0)' }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {[
                { icon: MapPin, label: t.contactStrip.address, value: 'Britam Towers, Hospital Road, Upper Hill, Nairobi, Kenya', href: null, iconColor: '#1A2B5E', iconBg: 'rgba(26,43,94,0.07)' },
                { icon: Phone, label: t.contactStrip.phone, value: '+254 723 887 417', href: 'tel:+254723887417', iconColor: '#F5A623', iconBg: 'rgba(245,166,35,0.10)' },
                { icon: Mail, label: t.contactStrip.email, value: 'clin@clincorps.com', href: 'mailto:clin@clincorps.com', iconColor: '#1A2B5E', iconBg: 'rgba(26,43,94,0.07)' },
                { icon: ShieldCheck, label: t.contactStrip.authorized, value: t.contactStrip.authorizedValue, href: null, iconColor: '#F5A623', iconBg: 'rgba(245,166,35,0.10)' },
              ].map((item) => (
                <div key={item.label} className="flex gap-3 items-start">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: item.iconBg }}>
                    <item.icon size={15} style={{ color: item.iconColor }} />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: '#8899AE' }}>{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="font-sans font-semibold text-sm mt-0.5 hover:text-blue transition-colors duration-200 cursor-pointer" style={{ color: '#1A2B5E' }}>{item.value}</a>
                    ) : (
                      <p className="font-sans font-semibold text-sm mt-0.5" style={{ color: '#1A2B5E' }}>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-16 sm:py-20 lg:py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #040D1A, #0D1B45, #040D1A)' }} />
          <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
              <p className="font-mono text-[10px] uppercase tracking-[3px]" style={{ color: '#6B7A99' }}>{t.cta.eyebrow}</p>
              <div className="h-px w-8 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
            </div>
            <h2 className="font-sans font-black text-white" style={{ fontSize: 'clamp(26px, 4vw, 46px)' }}>
              {t.cta.titleStart}<span style={{ color: '#F5A623' }}>{t.cta.titleAccent}</span>
            </h2>
            <p className="font-sans text-sm sm:text-base leading-relaxed mt-4" style={{ color: '#6B7A99' }}>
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
