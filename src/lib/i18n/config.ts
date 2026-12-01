// Site languages. English is the default and keeps the original, unprefixed URLs
// (/about); Swahili lives under /sw (/sw/about). middleware.ts maps unprefixed
// public URLs onto the [lang] route segment internally.

export const locales = ['en', 'sw'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'en'

/** Request header middleware.ts sets to the resolved locale. */
export const LOCALE_HEADER = 'x-site-locale'

export const localeNames: Record<Locale, string> = { en: 'English', sw: 'Kiswahili' }
/** BCP-47 tags for <html lang>, Open Graph and hreflang. */
export const localeTags: Record<Locale, string> = { en: 'en-KE', sw: 'sw-KE' }
export const ogLocales: Record<Locale, string> = { en: 'en_KE', sw: 'sw_KE' }

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value)
}

/** Narrows a route param to a Locale, falling back to English. */
export function toLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale
}

/**
 * Prefixes an internal path for a locale: localePath('sw', '/about') → '/sw/about',
 * localePath('en', '/about') → '/about'. Hash/query suffixes are preserved.
 */
export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  if (locale === defaultLocale) return clean
  if (clean === '/') return `/${locale}`
  if (clean.startsWith('/#') || clean.startsWith('/?')) return `/${locale}${clean.slice(1)}`
  return `/${locale}${clean}`
}

/** Removes a leading locale segment: '/sw/about' → '/about', '/sw' → '/'. */
export function stripLocale(pathname: string): string {
  for (const locale of locales) {
    if (pathname === `/${locale}`) return '/'
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1)
  }
  return pathname || '/'
}

/** Picks the dictionary entry for a locale from a { en, sw } pair. */
export function pick<T>(dict: Record<Locale, T>, locale: Locale): T {
  return dict[locale]
}
