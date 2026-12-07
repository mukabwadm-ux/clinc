import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { listAllLivePosts } from '@/lib/blog/queries'
import { localePath, localeTags, locales, type Locale } from '@/lib/i18n/config'

// Regenerated when posts are saved (see revalidatePost) and at least hourly.
export const revalidate = 3600

const routes: { path: string; priority: number }[] = [
  { path: '', priority: 1 },
  { path: '/products', priority: 0.9 },
  { path: '/paint-calculator', priority: 0.7 },
  { path: '/leadership', priority: 0.8 },
  { path: '/about', priority: 0.8 },
  { path: '/projects', priority: 0.8 },
  { path: '/case-stories', priority: 0.7 },
  { path: '/guides', priority: 0.7 },
  { path: '/guides/marine-paint-systems', priority: 0.6 },
  { path: '/blog', priority: 0.8 },
  { path: '/contact', priority: 0.6 },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date()
  const posts = await listAllLivePosts()

  // Every static page exists in each language; list each version with
  // hreflang alternates. Blog posts are written in English only.
  const url = (locale: Locale, path: string) => `${SITE_URL}${path ? localePath(locale, path) : locale === 'en' ? '' : `/${locale}`}`
  const languages = (path: string) =>
    Object.fromEntries(locales.map((l) => [localeTags[l], url(l, path)]))

  return [
    ...routes.flatMap(({ path, priority }) =>
      locales.map((locale) => ({
        url: url(locale, path),
        lastModified: path === '/blog' && posts[0] ? new Date(posts[0].updated_at) : lastModified,
        changeFrequency: path === '/blog' ? ('weekly' as const) : ('monthly' as const),
        priority,
        alternates: { languages: languages(path) },
      }))
    ),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      ...(p.cover_image_url ? { images: [p.cover_image_url] } : {}),
    })),
  ]
}
