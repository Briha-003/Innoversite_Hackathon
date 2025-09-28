import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const applicationId = params.id

    // In real app, this would query the database
    const mockApplications = [
      {
        id: "APP-001",
        companyName: "TechFlow Solutions",
        industry: "Technology",
        country: "Singapore",
        email: "contact@techflow.sg",
        description: "AI-powered workflow automation platform",
        loanAmount: 750000,
        submittedAt: "2024-01-15T10:30:00Z",
        status: "pending",
        documents: ["business_plan.pdf", "financial_statements.xlsx"],
      },
      {
        id: "APP-002",
        companyName: "GreenEnergy Dynamics",
        industry: "Energy",
        country: "Malaysia",
        email: "info@greenenergy.my",
        description: "Renewable energy solutions provider",
        loanAmount: 1200000,
        submittedAt: "2024-01-14T14:20:00Z",
        status: "under_review",
        riskScore: 45,
        documents: ["project_proposal.pdf", "environmental_impact.pdf"],
      },
    ]

    const application = mockApplications.find((app) => app.id === applicationId)

    if (!application) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      application,
    })
  } catch (error) {
    console.error("Fetch application error:", error)
    return NextResponse.json({ error: "Failed to fetch application" }, { status: 500 })
  }
}
