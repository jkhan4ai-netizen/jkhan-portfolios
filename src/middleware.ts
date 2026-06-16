import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextRequest, NextResponse } from 'next/server';
import { updateSession } from './lib/supabase/middleware';

const intlMiddleware = createMiddleware(routing);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // 1. Skip i18n for internal/static paths
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon') ||
    pathname.includes('.') && !pathname.startsWith('/admin')
  ) {
    return NextResponse.next();
  }

  // 2. Handle Admin Routes (No i18n, just Supabase Auth)
  if (pathname.startsWith('/admin')) {
    const response = NextResponse.next();
    return await updateSession(request, response);
  }

  // 3. Handle Public Routes (i18n)
  const response = intlMiddleware(request);
  return await updateSession(request, response);
}

export const config = {
  // Match all pathnames except those starting with api, _next, or files with extensions
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
