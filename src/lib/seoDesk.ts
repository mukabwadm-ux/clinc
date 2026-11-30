// SEO Desk connection.
//
// Outgoing: when a post is saved, its title, content and category go to SEO Desk.
// SEO Desk writes a meta title and description, and its owner reviews them.
// Incoming: approved metadata comes back to /api/seo-desk (see that route).
//
// All three variables must be set. Without them, nothing is sent and the site
// works exactly as before.
import { timingSafeEqual } from 'node:crypto'

const URL_ = process.env.SEO_DESK_URL
const CLIENT_ID = process.env.SEO_DESK_CLIENT_ID
const SITE_KEY = process.env.SEO_DESK_SITE_KEY

export const seoDeskConfigured = Boolean(URL_ && CLIENT_ID && SITE_KEY)

interface PostForSeoDesk {
  id: string
  slug: string
  title: string
  content: string
  category: string
  status: 'draft' | 'published'
}

/**
 * Send a post to SEO Desk. Never throws: a slow or failing SEO Desk must not
 * affect saving posts. Call it from `after()` so the editor is not kept waiting.
 */
export async function sendPostToSeoDesk(post: PostForSeoDesk): Promise<void> {
  if (!seoDeskConfigured) return
  try {
    const res = await fetch(URL_!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${SITE_KEY}` },
      body: JSON.stringify({
        action: 'ingest_page',
        client_id: CLIENT_ID,
        external_id: post.id,
        path: `/blog/${post.slug}`,
        title: post.title,
        content: post.content,
        category: post.category,
        status: post.status,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) console.error('[seo-desk] send failed', res.status, (await res.text()).slice(0, 200))
  } catch (e) {
    console.error('[seo-desk] send failed', e instanceof Error ? e.message : e)
  }
}

/** True when the request carries this site's SEO Desk key (constant-time check). */
export function isSeoDeskRequest(req: Request): boolean {
  if (!SITE_KEY) return false
  const given = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '').trim() ?? ''
  const a = Buffer.from(given)
  const b = Buffer.from(SITE_KEY)
  return a.length === b.length && timingSafeEqual(a, b)
}
