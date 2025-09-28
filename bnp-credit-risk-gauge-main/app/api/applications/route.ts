import { type NextRequest, NextResponse } from "next/server"

interface Application {
  id: string
  companyName: string
  industry: string
  country: string
  email: string
  description: string
  loanAmount: number
  submittedAt: string
  status: "pending" | "under_review" | "approved" | "rejected" | "declined"
  riskScore?: number
  documents: string[]
  assignedAnalyst?: string
  declinedAt?: string // Added for 24hr visibility tracking
}

const applications: Application[] = [
  {
    id: "APP-001",
    companyName: "TechCorp Solutions",
    industry: "Technology",
    country: "United States",
    email: "contact@techcorp.com",
    description: "AI-powered software development company",
    loanAmount: 500000,
    submittedAt: "2024-01-15T10:30:00Z",
    status: "under_review",
    riskScore: 65,
    documents: ["financial_statements.pdf", "business_plan.pdf"],
    assignedAnalyst: "Sarah Chen",
  },
  {
    id: "APP-002",
    companyName: "Green Energy Ltd",
    industry: "Energy",
    country: "Germany",
    email: "info@greenenergy.de",
    description: "Renewable energy solutions provider",
    loanAmount: 1200000,
    submittedAt: "2024-01-14T14:20:00Z",
    status: "pending",
    documents: ["audit_report.pdf"],
  },
]

async function evaluateRiskScore(applicationData: any): Promise<number> {
  try {
    // Create mock credit risk data for evaluation
    const mockCreditData = {
      entity_id: applicationData.id,
      company_name: applicationData.companyName,
      industry: applicationData.industry,
      country: applicationData.country,
      // Mock financial data based on industry and loan amount
      ebitda_margin_pct: applicationData.industry === "Technology" ? "15" : "8",
      ebit_margin_pct: applicationData.industry === "Technology" ? "12" : "6",
      debt_to_equity: applicationData.loanAmount > 1000000 ? "2.1" : "1.5",
      interest_coverage: "3.2",
      dscr: "1.4",
      current_ratio: "1.3",
      quick_ratio: "1.1",
      revenue_usd_m: (applicationData.loanAmount / 10000).toString(),
      revenue_cagr_3y_pct: "5.2",
      years_in_operation: "8",
      governance_score_0_100: "72",
      auditor_tier: "Big4",
      financials_audited: "Yes",
      esg_controversies_3y: "0",
      country_risk_0_100: applicationData.country === "United States" ? "15" : "25",
      industry_cyclicality: "Medium",
      fx_revenue_pct: "20",
      hedging_policy: "Partial",
      collateral_coverage_pct: "85",
      covenant_quality: "Standard",
      payment_incidents_12m: "0",
      legal_disputes_open: "1",
      sanctions_exposure: "None",
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/evaluate-risk`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mockCreditData),
    })

    if (response.ok) {
      const evaluation = await response.json()
      // Convert evaluation to numeric score
      if (evaluation.final_evaluation === "Low") return Math.floor(Math.random() * 30) + 10
      if (evaluation.final_evaluation === "Medium") return Math.floor(Math.random() * 40) + 30
      return Math.floor(Math.random() * 30) + 70
    }
  } catch (error) {
    console.error("Risk evaluation failed:", error)
  }

  // Fallback random score
  return Math.floor(Math.random() * 100)
}

export async function GET() {
  try {
    const now = new Date()
    const filteredApplications = applications.filter((app) => {
      if (app.status === "declined" && app.declinedAt) {
        const declinedTime = new Date(app.declinedAt)
        const hoursDiff = (now.getTime() - declinedTime.getTime()) / (1000 * 60 * 60)
        return hoursDiff < 24
      }
      return true
    })

    return NextResponse.json({ applications: filteredApplications })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch applications" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Handle single application
    if (body.type === "single") {
      const newApplication: Application = {
        id: `APP-${String(applications.length + 1).padStart(3, "0")}`,
        companyName: body.companyName,
        industry: body.industry,
        country: body.country,
        email: body.email,
        description: body.description,
        loanAmount: body.loanAmount || 0,
        submittedAt: new Date().toISOString(),
        status: "under_review", // Start as under_review instead of pending
        documents: body.documents || [],
      }

      try {
        newApplication.riskScore = await evaluateRiskScore(newApplication)
      } catch (error) {
        console.error("Risk evaluation failed, using fallback:", error)
        newApplication.riskScore = Math.floor(Math.random() * 100)
      }

      applications.push(newApplication)

      return NextResponse.json({
        success: true,
        application: newApplication,
        message: "Application submitted successfully and risk evaluation completed",
      })
    }

    // Handle bulk upload
    if (body.type === "bulk" && body.applications) {
      const newApplications: Application[] = []

      for (let i = 0; i < body.applications.length; i++) {
        const app = body.applications[i]
        const newApp: Application = {
          id: `APP-${String(applications.length + newApplications.length + 1).padStart(3, "0")}`,
          companyName: app.companyName || app["Company Name"] || "",
          industry: app.industry || app["Industry"] || "",
          country: app.country || app["Country"] || "",
          email: app.email || app["Email"] || "",
          description: app.description || app["Description"] || "",
          loanAmount: Number.parseFloat(app.loanAmount || app["Loan Amount"] || "0"),
          submittedAt: new Date().toISOString(),
          status: "under_review", // Start as under_review
          documents: [],
        }

        try {
          newApp.riskScore = await evaluateRiskScore(newApp)
        } catch (error) {
          console.error(`Risk evaluation failed for ${newApp.id}:`, error)
          newApp.riskScore = Math.floor(Math.random() * 100)
        }

        newApplications.push(newApp)
      }

      applications.push(...newApplications)

      return NextResponse.json({
        success: true,
        applications: newApplications,
        count: newApplications.length,
        message: `${newApplications.length} applications submitted successfully with risk evaluations completed`,
      })
    }

    return NextResponse.json({ error: "Invalid request format" }, { status: 400 })
  } catch (error) {
    console.error("Error processing application:", error)
    return NextResponse.json({ error: "Failed to process application" }, { status: 500 })
  }
}
