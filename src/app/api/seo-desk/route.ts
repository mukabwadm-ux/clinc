import { NextResponse } from 'next/server'
import { z } from 'zod'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { isSeoDeskRequest } from '@/lib/seoDesk'
import { revalidatePost } from '../admin/posts/shared'

// SEO Desk calls this when its owner approves a post's meta title and
// description. It is authorised by the shared SEO_DESK_SITE_KEY, not the
// admin cookie, so it lives outside /api/admin.
const bodySchema = z.object({
  external_id: z.uuid(),
  meta_title: z.string().trim().min(1).max(120),
  meta_description: z.string().trim().min(1).max(320),
})

export async function POST(req: Request) {
  if (!isSeoDeskRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
  const parsed = bodySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid body' }, { status: 422 })
  }

  // Only the two metadata fields change; updated_at stays put because the
  // post's content did not change.
  const { data, error } = await supabaseAdmin
    .from('posts')
    .update({ meta_title: parsed.data.meta_title, meta_description: parsed.data.meta_description })
    .eq('id', parsed.data.external_id)
    .select('slug')
    .maybeSingle()

  if (error) {
    console.error('[seo-desk apply]', error.code, error.message)
    return NextResponse.json({ error: 'Failed to update post' }, { status: 500 })
  }
  if (!data) return NextResponse.json({ error: 'Post not found' }, { status: 404 })

  revalidatePost(data.slug)
  return NextResponse.json({ ok: true, slug: data.slug })
}
