import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get("session")

    if (!sessionCookie) {
      return NextResponse.json({ user: null }, { status: 200 })
    }

    try {
      const sessionData = JSON.parse(atob(sessionCookie.value))

      // Check if session is expired (24 hours)
      if (Date.now() - sessionData.loginTime > 24 * 60 * 60 * 1000) {
        return NextResponse.json({ user: null }, { status: 200 })
      }

      return NextResponse.json({
        user: {
          id: sessionData.userId,
          username: sessionData.username,
          fullName: sessionData.fullName,
          role: sessionData.role,
        },
      })
    } catch (error) {
      return NextResponse.json({ user: null }, { status: 200 })
    }
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
