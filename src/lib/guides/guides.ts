import type { Locale } from '@/lib/i18n/config'

export interface GuideSummary {
  slug: string
  title: string
  description: string
  category: string
}

/**
 * Index of published guides. Add an entry here (in both languages) plus a page
 * under src/app/[lang]/(site)/guides/[slug]/ for each new guide.
 */
const GUIDES_EN: GuideSummary[] = [
  {
    slug: 'marine-paint-systems',
    title: 'Marine Paint Systems',
    description:
      "Recommended Hempel coating systems for every area of a vessel — topside to cargo holds — plus a look at Hempel's antifouling technology.",
    category: 'Marine',
  },
]

const GUIDES_SW: GuideSummary[] = [
  {
    slug: 'marine-paint-systems',
    title: 'Mifumo ya Rangi za Baharini',
    description:
      'Mifumo ya rangi za Hempel inayopendekezwa kwa kila sehemu ya meli — kuanzia ubavu wa juu hadi vyumba vya mizigo — pamoja na teknolojia ya Hempel ya rangi ya kuzuia viumbe vya baharini (antifouling).',
    category: 'Baharini',
  },
]

/** Guide index per language. */
export const GUIDES_BY_LOCALE: Record<Locale, GuideSummary[]> = { en: GUIDES_EN, sw: GUIDES_SW }

/** English guide index (also used by the admin post editor). */
export const GUIDES: GuideSummary[] = GUIDES_EN

export function getGuides(lang: Locale): GuideSummary[] {
  return GUIDES_BY_LOCALE[lang]
}
