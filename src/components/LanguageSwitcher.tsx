'use client'

import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { localeNames, localePath, locales, stripLocale } from '@/lib/i18n/config'
import { useLocale } from '@/lib/i18n/LocaleProvider'
import { common } from '@/lib/i18n/dictionaries/common'

/**
 * EN | SW toggle. Links to the same page in the other language; plain <a>
 * links so the server renders the page (and <html lang>) fresh.
 */
export default function LanguageSwitcher({ className, size = 'sm' }: { className?: string; size?: 'sm' | 'lg' }) {
  const locale = useLocale()
  // usePathname may or may not include the locale prefix depending on how the
  // request was rewritten, so normalise it first.
  const basePath = stripLocale(usePathname() || '/')

  return (
    <div
      role="group"
      aria-label={common[locale].switcher.label}
      className={cn('inline-flex items-center rounded-full p-0.5', className)}
      style={{ border: '1px solid rgba(255,255,255,0.18)', background: 'rgba(255,255,255,0.04)' }}
    >
      {locales.map((l) => {
        const active = l === locale
        return (
          <a
            key={l}
            href={localePath(l, basePath)}
            hrefLang={l}
            lang={l}
            aria-current={active ? 'true' : undefined}
            title={localeNames[l]}
            className={cn(
              'font-sans font-black uppercase tracking-wider rounded-full transition-colors duration-200 cursor-pointer',
              size === 'lg' ? 'px-4 py-2 text-sm' : 'px-2.5 py-1 text-[11px]',
              active ? 'bg-gold text-navy' : 'text-white/65 hover:text-white'
            )}
          >
            {l}
          </a>
        )
      })}
    </div>
  )
}
