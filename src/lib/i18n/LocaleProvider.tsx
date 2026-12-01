'use client'

import { createContext, useCallback, useContext } from 'react'
import { defaultLocale, localePath, type Locale } from './config'

const LocaleContext = createContext<Locale>(defaultLocale)

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}

/** Current site language, for client components. */
export function useLocale(): Locale {
  return useContext(LocaleContext)
}

/** Returns a function that prefixes internal paths for the current language. */
export function useLocalePath(): (path: string) => string {
  const locale = useLocale()
  return useCallback((path: string) => localePath(locale, path), [locale])
}
