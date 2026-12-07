'use client'

import NotFoundContent from '@/components/NotFoundContent'
import { useLocale } from '@/lib/i18n/LocaleProvider'

// Shown when a page calls notFound() (e.g. a missing blog post or product).
// Takes the language from the [lang] layout's provider. Do not read request
// headers here: this boundary wraps every public page, so headers() would
// make the whole site render dynamically instead of statically.
// Unmatched URLs are handled by app/global-not-found.tsx.
export default function NotFound() {
  return <NotFoundContent lang={useLocale()} />
}
