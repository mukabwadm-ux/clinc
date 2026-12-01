import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Tag, Beaker, Wrench, ShieldCheck } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/sections/Footer'
import ProductDownloads from '@/components/ProductDownloads'
import QuoteButton from '@/components/QuoteButton'
import { supabase } from '@/lib/supabase'
import { getLocale } from '@/lib/i18n/server'
import { localeAlternates } from '@/lib/i18n/metadata'
import { localePath } from '@/lib/i18n/config'
import { productsPage } from '@/lib/i18n/dictionaries/products'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ lang: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLocale(params)
  const { slug } = await params
  const t = productsPage[lang].detail
  const { data } = await supabase.from('products').select('name, description, category').eq('slug', slug).eq('is_active', true).single()
  if (!data) return { title: t.notFoundTitle }
  const desc = data.description.replace(/<[^>]*>/g, '').replace(/&[a-z]+;/gi, ' ').trim().slice(0, 160)
  return {
    title: t.metaTitle(data.name, data.category === 'marine'),
    description: t.metaDescription(data.name, desc),
    alternates: localeAlternates(lang, `/products/${slug}`),
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const lang = await getLocale(params)
  const { slug } = await params
  const t = productsPage[lang]
  const { data: p } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single()

  if (!p) notFound()

  const isMarine = p.category === 'marine'
  const sectionHref = localePath(lang, `/products#${isMarine ? 'marine' : 'industrial'}`)
  const sectionLabel = isMarine ? t.category.marineCoatings : t.category.industrialCoatings

  // Image priority: featured_image_url → images[0] → image_url
  const images: Array<{ url: string; alt: string }> = Array.isArray(p.images) ? p.images : []
  const primaryImage = p.featured_image_url || images[0]?.url || p.image_url || null
  const primaryAlt   = p.featured_image_alt  || images[0]?.alt || p.name

  return (
    <>
      <Navbar />
      <main className="min-h-screen text-white" style={{ background: '#040D1A' }}>

        {/* ── Breadcrumb ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-sans flex-wrap" style={{ color: '#6B7A99' }}>
            <a href={localePath(lang, '/products')} className="hover:text-gold transition-colors duration-200 flex items-center gap-1 cursor-pointer">
              <ArrowLeft size={13} /> {t.detail.breadcrumbProducts}
            </a>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>/</span>
            <a href={sectionHref} className="hover:text-gold transition-colors duration-200 cursor-pointer">{sectionLabel}</a>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>/</span>
            <span className="text-white">{p.name}</span>
          </div>
        </div>

        {/* ── Product hero ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-10 lg:gap-16 items-start">

            {/* Image column */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-full rounded-2xl overflow-hidden border border-gray-100 flex items-center justify-center p-8 sm:p-12 bg-white" style={{ minHeight: 260 }}>
                {primaryImage ? (
                  <Image
                    src={primaryImage}
                    alt={primaryAlt}
                    width={280}
                    height={280}
                    className="object-contain drop-shadow-2xl"
                  />
                ) : (
                  <div className="w-44 h-44 rounded-xl flex items-center justify-center" style={{ background: '#F1F5F9' }}>
                    <p className="text-xs font-semibold" style={{ color: '#CBD5E1' }}>{t.detail.noImage}</p>
                  </div>
                )}
              </div>

              {/* Thumbnail strip for additional images */}
              {images.length > 1 && (
                <div className="flex gap-2 w-full overflow-x-auto pb-1">
                  {images.map((img, i) => (
                    <div key={i} className="shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-white border border-gray-200 flex items-center justify-center p-1">
                      <Image src={img.url} alt={img.alt} width={56} height={56} className="object-contain" />
                    </div>
                  ))}
                </div>
              )}

              <QuoteButton productName={p.name} variant="gold" fullWidth />

              {/* Downloads */}
              <ProductDownloads
                pds={p.product_data_sheet_url}
                sds={p.safety_data_sheet_url}
                ai={p.application_instruction_url}
                dark
              />

              {/* Trust badge */}
              <div className="w-full rounded-xl p-4 flex items-center gap-3" style={{ border: '1px solid rgba(245,166,35,0.15)', background: 'rgba(245,166,35,0.04)' }}>
                <ShieldCheck size={18} style={{ color: '#F5A623' }} className="shrink-0" />
                <div>
                  <p className="font-sans font-bold text-white text-xs">{t.detail.genuineTitle}</p>
                  <p className="font-sans text-[11px] mt-0.5" style={{ color: '#6B7A99' }}>{t.detail.genuineBody}</p>
                </div>
              </div>
            </div>

            {/* Details column */}
            <div>
              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest" style={{ background: 'rgba(0,112,192,0.15)', color: '#0070C0' }}>
                  <Tag size={10} /> {p.tag}
                </span>
                {p.code && (
                  <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest" style={{ background: 'rgba(245,166,35,0.12)', color: '#F5A623' }}>
                    {p.code}
                  </span>
                )}
                <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest" style={{ background: 'rgba(0,212,180,0.10)', color: '#00D4B4' }}>
                  {isMarine ? t.category.marine : t.category.industrial}
                </span>
              </div>

              {/* Name */}
              <h1 className="font-sans font-black text-white leading-tight" style={{ fontSize: 'clamp(28px, 4vw, 56px)' }}>
                {p.name}
              </h1>

              <div className="w-12 h-0.5 mt-4 mb-8 rounded-full" style={{ background: 'linear-gradient(90deg, #F5A623, #0070C0)' }} />

              {/* Description */}
              <div className="space-y-4">
                <div className="rounded-2xl p-6 sm:p-8" style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)' }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(0,112,192,0.15)' }}>
                      <Beaker size={15} className="text-blue" />
                    </div>
                    <h2 className="font-sans font-black text-white text-base sm:text-lg">{t.detail.description}</h2>
                  </div>
                  <div
                    className="font-sans text-sm sm:text-[15px] leading-relaxed prose prose-invert prose-sm max-w-none [&_h2]:text-white [&_h2]:font-black [&_h2]:text-base [&_h3]:text-white [&_h3]:font-bold [&_h3]:text-sm [&_ul]:list-disc [&_ul]:ml-4 [&_ol]:list-decimal [&_ol]:ml-4 [&_li]:mb-1 [&_p]:mb-2"
                    style={{ color: '#6B7A99' }}
                    dangerouslySetInnerHTML={{ __html: p.description }}
                  />
                </div>

                <div className="rounded-2xl p-6 sm:p-8" style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)' }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(245,166,35,0.12)' }}>
                      <Wrench size={15} style={{ color: '#F5A623' }} />
                    </div>
                    <h2 className="font-sans font-black text-white text-base sm:text-lg">{t.detail.contactTitle}</h2>
                  </div>
                  <p className="font-sans text-sm sm:text-[15px] leading-relaxed mb-4" style={{ color: '#6B7A99' }}>
                    {t.detail.contactBody(p.name)}
                  </p>
                  <a
                    href={localePath(lang, '/contact')}
                    className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer hover:gap-3 transition-all duration-200"
                    style={{ color: '#F5A623' }}
                  >
                    {t.detail.getInTouch} <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Back link ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)', paddingTop: '1.5rem' }}>
          <a
            href={sectionHref}
            className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer hover:gap-3 transition-all duration-200"
            style={{ color: '#F5A623' }}
          >
            <ArrowLeft size={14} /> {t.detail.backTo(sectionLabel)}
          </a>
        </div>

      </main>
      <Footer lang={lang} />
    </>
  )
}
