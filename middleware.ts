import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import { getJwtSecret } from '@/lib/config';

const COOKIE_NAME = 'teamhub_session';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(COOKIE_NAME)?.value;

  let isAuthenticated = false;
  if (token) {
    try {
      await jwtVerify(token, getJwtSecret());
      isAuthenticated = true;
    } catch {
      isAuthenticated = false;
    }
  }

  // Public paths that do not require auth
  const isAuthPage = pathname === '/login';
  const isPublicApi = pathname === '/api/auth/login' || pathname === '/api/auth/logout';
  const isStaticFile =
    pathname.startsWith('/_next') ||
    pathname === '/favicon.ico' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml';

  if (isStaticFile || isPublicApi) {
    return NextResponse.next();
  }

  // If user is trying to access auth page while already logged in
  if (isAuthPage) {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL('/announcements', request.url));
    }
    return NextResponse.next();
  }

  // Protected application routes & APIs
  if (!isAuthenticated) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
