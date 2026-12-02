import { NextResponse } from 'next/server';

// resume.motionbysumit.com → shows the /resume page
export function middleware(request) {
  const host = (request.headers.get('host') || '').toLowerCase();
  if (host.startsWith('resume.') && request.nextUrl.pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/resume';
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = { matcher: '/' };
