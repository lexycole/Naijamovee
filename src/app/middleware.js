// middleware.js
import { NextResponse } from 'next/server'
import { verifyToken } from './lib/auth'

export function middleware(request) {
  const token = request.cookies.get('token')?.value
  const { pathname } = request.nextUrl

  // Public routes
  if (pathname.startsWith('/auth') || pathname === '/') {
    return NextResponse.next()
  }

  // Protected routes
  if (!token) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  const decoded = verifyToken(token)
  if (!decoded) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  // Role-based access
  if (pathname.startsWith('/business') && decoded.role !== 'BUSINESS') {
    return NextResponse.redirect(new URL('/driver', request.url))
  }

  if (pathname.startsWith('/driver') && decoded.role !== 'DRIVER') {
    return NextResponse.redirect(new URL('/business', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/business/:path*', '/driver/:path*']
}