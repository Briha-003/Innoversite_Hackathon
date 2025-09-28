import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith("/settings")) {
    const sessionCookie = request.cookies.get("session")

    if (!sessionCookie) {
      return NextResponse.redirect(new URL("/", request.url))
    }

    try {
      const sessionData = JSON.parse(atob(sessionCookie.value))

      // Check if session is expired (24 hours)
      if (Date.now() - sessionData.loginTime > 24 * 60 * 60 * 1000) {
        return NextResponse.redirect(new URL("/", request.url))
      }

      // Check if user is admin
      if (sessionData.role !== "Admin") {
        return NextResponse.redirect(new URL("/dashboard", request.url))
      }
    } catch (error) {
      return NextResponse.redirect(new URL("/", request.url))
    }
  }

  if (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/upload") ||
    pathname.startsWith("/evaluate") ||
    pathname.startsWith("/analytics")
  ) {
    const sessionCookie = request.cookies.get("session")

    if (!sessionCookie && !request.nextUrl.searchParams.get("demo")) {
      return NextResponse.redirect(new URL("/", request.url))
    }

    if (sessionCookie) {
      try {
        const sessionData = JSON.parse(atob(sessionCookie.value))

        // Check if session is expired (24 hours)
        if (Date.now() - sessionData.loginTime > 24 * 60 * 60 * 1000) {
          return NextResponse.redirect(new URL("/", request.url))
        }
      } catch (error) {
        return NextResponse.redirect(new URL("/", request.url))
      }
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/analytics/:path*",
    "/settings/:path*",
    "/profile/:path*",
    "/upload/:path*",
    "/evaluate/:path*",
  ],
}
