import { type NextRequest, NextResponse } from "next/server"
import { findUserByUsername, createUser } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const { fullName, username, password } = await request.json()

    // Validate input
    if (!fullName || !username || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    const existingUser = findUserByUsername(username)
    if (existingUser) {
      return NextResponse.json({ error: "Username already exists" }, { status: 409 })
    }

    // Create new user
    const newUser = createUser({
      fullName,
      username,
      password, // In production, hash this password
      role: "Viewer", // Default role for new users
    })

    return NextResponse.json({ message: "User created successfully", userId: newUser.id }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
