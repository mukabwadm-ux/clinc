import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { isLocale, LOCALE_HEADER, toLocale, type Locale } from './config'

/** Resolves the [lang] route param in a server component; unknown values 404. */
export async function getLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return lang
}

/**
 * Locale for server components that receive no route params (not-found.tsx),
 * read from the header middleware.ts sets. Makes the caller dynamic, so use
 * getLocale(params) everywhere params are available.
 */
export async function getRequestLocale(): Promise<Locale> {
  return toLocale((await headers()).get(LOCALE_HEADER) ?? undefined)
}
