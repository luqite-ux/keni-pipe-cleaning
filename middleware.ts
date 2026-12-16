import { NextRequest, NextResponse } from 'next/server'
import { PREVIEW_COOKIE, protectPreviewResponse } from './lib/site-content/preview-protection'
import { isServiceGuardExcludedPath, isWebsiteServiceAvailable } from './lib/service-status'
import { evaluateHostSeoDecision, resolveCanonicalFormalHost } from './lib/seo-host-guard'

const ADMIN_SESSION_COOKIE = 'hq_admin_session'
const ADMIN_TENANT_COOKIE = 'hq_tenant_id'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const hasPreviewCookie = request.cookies.has(PREVIEW_COOKIE)

  const canonicalHost = resolveCanonicalFormalHost(process.env.SITE_CONTENT_DOMAIN || 'kenipipecleaning.com')
  const seoDecision = evaluateHostSeoDecision({
    requestHost: request.headers.get('x-forwarded-host') || request.headers.get('host'),
    canonicalHost,
    pathname,
    method: request.method,
  })
  if (seoDecision.action === 'redirect_permanent' && seoDecision.targetHost) {
    const target = request.nextUrl.clone()
    target.protocol = 'https'
    target.host = seoDecision.targetHost
    target.port = ''
    const redirectRes = NextResponse.redirect(target, seoDecision.statusCode ?? 308)
    Object.entries(seoDecision.headers).forEach(([k, v]) => redirectRes.headers.set(k, v))
    return redirectRes
  }

  const isAdminAuthRoute =
    pathname === '/admin/login' ||
    pathname.startsWith('/admin/login/') ||
    pathname === '/admin/logout' ||
    pathname.startsWith('/admin/logout/')

  if (!isAdminAuthRoute && (pathname === '/admin' || pathname.startsWith('/admin/'))) {
    const hasSession = Boolean(request.cookies.get(ADMIN_SESSION_COOKIE)?.value)
    const hasTenant = Boolean(request.cookies.get(ADMIN_TENANT_COOKIE)?.value)
    if (!hasSession || !hasTenant) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = '/admin/login'
      loginUrl.searchParams.set('reason', 'unauthorized')
      return NextResponse.redirect(loginUrl)
    }
  }

  if (!isServiceGuardExcludedPath(pathname) && !(await isWebsiteServiceAvailable())) {
    const rewrite = NextResponse.rewrite(new URL('/service-expired', request.url))
    protectPreviewResponse(rewrite.headers, hasPreviewCookie)
    return rewrite
  }

  const response = NextResponse.next()
  if (seoDecision.action === 'noindex') {
    Object.entries(seoDecision.headers).forEach(([k, v]) => response.headers.set(k, v))
  }
  protectPreviewResponse(response.headers, hasPreviewCookie)
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}
