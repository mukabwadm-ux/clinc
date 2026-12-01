import NotFoundContent from '@/components/NotFoundContent'
import { getRequestLocale } from '@/lib/i18n/server'

// Shown when a page calls notFound() (e.g. a missing blog post or product).
// Unmatched URLs are handled by app/global-not-found.tsx.
export default async function NotFound() {
  return <NotFoundContent lang={await getRequestLocale()} />
}
