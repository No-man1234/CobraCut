import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith('/portal-cbr')) {
    const authCookie = request.cookies.get('cobracut_admin_auth')
    if (authCookie?.value !== 'authenticated') {
      const url = request.nextUrl.clone()
      url.pathname = '/access-cbr'
      return NextResponse.redirect(url)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/portal-cbr/:path*'],
}
