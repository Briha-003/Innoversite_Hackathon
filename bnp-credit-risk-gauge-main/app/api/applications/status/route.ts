import { type NextRequest, NextResponse } from "next/server"

const users: Array<{
  id: string
  fullName: string
  username: string
  password: string
  role: string
  createdAt: string
}> = [
  {
    id: "admin",
    fullName: "Administrator",
    username: "Admin",
    password: "admin",
    role: "Admin",
    createdAt: new Date().toISOString(),
  },
]

export async function POST(request: NextRequest) {
  try {
    const { applicationId, status, assignedAnalyst } = await request.json()

    if (!applicationId || !status) {
      return NextResponse.json({ error: "Application ID and status are required" }, { status: 400 })
    }

    if (!["approved", "rejected", "under_review", "declined"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 })
    }

    if (status === "approved" && !assignedAnalyst) {
      return NextResponse.json(
        {
          error: "Analyst assignment required for approved applications",
          requiresAnalyst: true,
          availableAnalysts: users
            .filter((u) => u.role !== "Viewer")
            .map((u) => ({
              id: u.id,
              name: u.fullName,
              username: u.username,
            })),
        },
        { status: 400 },
      )
    }

    const updateData: any = { status }
    if (status === "declined") {
      updateData.declinedAt = new Date().toISOString()
    }
    if (assignedAnalyst) {
      updateData.assignedAnalyst = assignedAnalyst
    }

    console.log(`[v0] Updating application ${applicationId}:`, updateData)

    return NextResponse.json({
      success: true,
      message: `Application ${applicationId} ${status === "approved" ? `approved and assigned to ${assignedAnalyst}` : `status updated to ${status}`}`,
      applicationId,
      status,
      assignedAnalyst,
    })
  } catch (error) {
    console.error("Status update error:", error)
    return NextResponse.json({ error: "Failed to update application status" }, { status: 500 })
  }
}

export async function GET() {
  try {
    const analysts = users
      .filter((u) => u.role !== "Viewer")
      .map((u) => ({
        id: u.id,
        name: u.fullName,
        username: u.username,
        role: u.role,
      }))

    return NextResponse.json({ analysts })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch analysts" }, { status: 500 })
  }
}
