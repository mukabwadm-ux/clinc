import { NextRequest, NextResponse } from 'next/server'
import { jwtVerify } from 'jose'
import { defaultLocale, LOCALE_HEADER, locales } from '@/lib/i18n/config'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    return adminAuth(request)
  }
  return localeRouting(request)
}

/**
 * Public pages live under app/[lang]. English keeps its original unprefixed
 * URLs (/about is served from /en/about internally); other languages use a
 * visible prefix (/sw/about). An explicit /en/... URL redirects to the
 * unprefixed one so each page has a single English address.
 */
function localeRouting(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(defaultLocale.length + 1) || '/'
    return NextResponse.redirect(url, 308)
  }

  // Passed to server components that get no route params (not-found.tsx).
  const headers = new Headers(request.headers)
  const prefixed = locales.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))
  headers.set(LOCALE_HEADER, prefixed ?? defaultLocale)

  if (prefixed) return NextResponse.next({ request: { headers } })

  const url = request.nextUrl.clone()
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url, { request: { headers } })
}

async function adminAuth(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isAdminPage = pathname.startsWith('/admin') && pathname !== '/admin/login'
  const isAdminAPI = pathname.startsWith('/api/admin') && pathname !== '/api/admin/login'

  if (!isAdminPage && !isAdminAPI) return NextResponse.next()

  const token = request.cookies.get('admin_token')?.value

  if (!token) {
    if (isAdminAPI) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }

  try {
    const secret = new TextEncoder().encode(process.env.ADMIN_JWT_SECRET!)
    await jwtVerify(token, secret)
    return NextResponse.next()
  } catch {
    if (isAdminAPI) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const res = NextResponse.redirect(new URL('/admin/login', request.url))
    res.cookies.delete('admin_token')
    return res
  }
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*',
    // Public pages: everything except other API routes, Next internals,
    // metadata routes and files with an extension (images, PDFs, etc.).
    // /blog/feed.xml has an extension, so it skips this and is served from
    // app/blog/feed.xml directly.
    '/((?!api/|_next/|admin|sitemap\\.xml|robots\\.txt|icon\\.png|.*\\.[^/]+$).*)',
  ],
}
