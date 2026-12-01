import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'
import { defaultLocale, localePath, localeTags, locales, ogLocales, type Locale } from './config'

/**
 * Canonical + hreflang alternates for a page that exists in every language.
 * `path` is the English (unprefixed) path, e.g. '/about' or '' for home.
 */
export function localeAlternates(locale: Locale, path: string): Metadata['alternates'] {
  const p = path || '/'
  const url = (l: Locale) => {
    const local = localePath(l, p)
    return `${SITE_URL}${local === '/' ? '' : local}`
  }
  const languages: Record<string, string> = {}
  for (const l of locales) languages[localeTags[l]] = url(l)
  languages['x-default'] = url(defaultLocale)
  return { canonical: url(locale), languages }
}

export function ogLocale(locale: Locale) {
  return {
    locale: ogLocales[locale],
    alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
  }
}
