"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import {
  ArrowLeft,
  Building2,
  MapPin,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Download,
  Edit,
  MoreHorizontal,
  Users,
  BarChart3,
  Brain,
  FileText,
  Shield,
  Calculator,
} from "lucide-react"
import Link from "next/link"
import { RiskGaugeChart } from "@/components/risk-gauge-chart"
import { ComplianceChecks } from "@/components/compliance-checks"
import { FinancialMetrics } from "@/components/financial-metrics"
import { DocumentViewer } from "@/components/document-viewer"

interface ApplicantData {
  id: string
  entityName: string
  sector: string
  country: string
  submittedAt: string
  status: "Processing" | "Completed" | "Pending" | "Approved" | "Rejected"
  riskScore: number
  riskLevel: "Low" | "Medium" | "High"
  applicationVolume: number
  approvalProbability: number
  processingTime: number
  lastUpdated: string
  assignedAnalyst: string
  complianceStatus: "Passed" | "Failed" | "Pending"
  documents: Array<{
    id: string
    name: string
    type: string
    uploadedAt: string
    size: number
  }>
}

interface LLMAnalysis {
  riskAnalysis: string
  financialHealth: string
  complianceAssessment: string
  whatIfScenarios: string
  generatedAt: string
}

const mockApplicantData: ApplicantData = {
  id: "ENT001",
  entityName: "Helios Holdings Pte Ltd",
  sector: "Industrials",
  country: "Indonesia",
  submittedAt: "2024-01-15T10:30:00Z",
  status: "Completed",
  riskScore: 68,
  riskLevel: "Medium",
  applicationVolume: 12.5,
  approvalProbability: 73.2,
  processingTime: 2.4,
  lastUpdated: "2024-01-15T14:45:00Z",
  assignedAnalyst: "Sarah Chen",
  complianceStatus: "Passed",
  documents: [
    { id: "1", name: "Financial_Statements_2023.pdf", type: "PDF", uploadedAt: "2024-01-15T10:30:00Z", size: 2.4 },
    { id: "2", name: "Company_Profile.docx", type: "Word", uploadedAt: "2024-01-15T10:31:00Z", size: 1.2 },
    { id: "3", name: "KYC_Documentation.xlsx", type: "Excel", uploadedAt: "2024-01-15T10:32:00Z", size: 0.8 },
  ],
}

export default function ApplicantDetailPage() {
  const params = useParams()
  const [applicantData, setApplicantData] = useState<ApplicantData>(mockApplicantData)
  const [activeTab, setActiveTab] = useState("overview")
  const [llmAnalysis, setLlmAnalysis] = useState<LLMAnalysis | null>(null)
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false)
  const [whatIfFactors, setWhatIfFactors] = useState({
    revenue: 100,
    debtRatio: 100,
    currentRatio: 100,
    industryRisk: 100,
  })

  useEffect(() => {
    loadLLMAnalysis()
  }, [])

  const loadLLMAnalysis = async () => {
    setIsLoadingAnalysis(true)
    try {
      // Mock LLM analysis - in production this would come from the API
      const mockLLMAnalysis: LLMAnalysis = {
        riskAnalysis: `**Key Strengths:**
• Strong operational track record with 15+ years in industrials sector
• Adequate liquidity position with current ratio of 1.4x
• Diversified revenue base across Southeast Asian markets

**Primary Risk Concerns:**
• Elevated debt-to-equity ratio of 2.1x indicates high leverage
• Industry cyclicality exposure in capital-intensive industrials sector
• Geographic concentration risk in Indonesia market

**Industry & Geographic Context:**
The Indonesian industrials sector faces headwinds from commodity price volatility and infrastructure development cycles. Regional economic growth provides opportunities but regulatory changes pose risks.

**Recommendation:**
Monitor debt service capabilities closely and consider covenant adjustments. Company shows operational strength but financial leverage requires careful oversight.`,

        financialHealth: `**Financial Strength Score:** 6/10 - Adequate fundamentals with leverage concerns

**Liquidity Position:** Adequate - Current ratio of 1.4x provides reasonable short-term coverage, though quick ratio of 0.9x suggests some inventory dependency.

**Leverage Analysis:** Aggressive - Debt-to-equity of 2.1x is elevated for the sector. Interest coverage of 3.2x provides some cushion but limits financial flexibility.

**Growth Trajectory:** Stable - Revenue CAGR of 4.2% over 3 years shows steady but modest growth. EBITDA margins of 12% are industry-appropriate.

**Key Financial Risks:**
• High leverage limits ability to weather economic downturns
• Working capital management needs attention given inventory levels
• Currency exposure from regional operations requires hedging strategy`,

        complianceAssessment: `**Compliance Status:** Adequate

**Governance Quality:** Medium - Governance score of 68/100 indicates room for improvement. Board independence and audit committee effectiveness need strengthening.

**Regulatory Risks:**
• Indonesian regulatory changes in industrial licensing
• Environmental compliance requirements increasing
• Cross-border transaction reporting obligations

**AML/KYC Status:** Satisfactory - Documentation complete with Big4 auditor providing additional assurance. No sanctions exposure identified.

**Recommendations:**
• Enhance board governance practices and independence
• Implement comprehensive ESG reporting framework
• Strengthen internal controls and risk management systems`,

        whatIfScenarios: JSON.stringify([
          {
            name: "Economic Downturn",
            description: "Regional recession reduces demand by 20% and extends payment cycles",
            riskImpact: "+15 points",
            affectedMetrics: ["Revenue", "Current Ratio", "DSCR"],
          },
          {
            name: "Debt Refinancing",
            description: "Successfully refinance 50% of debt at lower rates with extended terms",
            riskImpact: "-8 points",
            affectedMetrics: ["Debt-to-Equity", "Interest Coverage", "DSCR"],
          },
          {
            name: "Regulatory Changes",
            description: "New Indonesian industrial regulations increase compliance costs by 15%",
            riskImpact: "+5 points",
            affectedMetrics: ["EBITDA Margin", "Governance Score"],
          },
        ]),
        generatedAt: new Date().toISOString(),
      }

      setLlmAnalysis(mockLLMAnalysis)
    } catch (error) {
      console.error("Failed to load LLM analysis:", error)
    } finally {
      setIsLoadingAnalysis(false)
    }
  }

  const calculateWhatIfScore = () => {
    const baseScore = applicantData.riskScore
    const revenueImpact = (whatIfFactors.revenue - 100) * -0.1
    const debtImpact = (whatIfFactors.debtRatio - 100) * 0.15
    const liquidityImpact = (whatIfFactors.currentRatio - 100) * -0.12
    const industryImpact = (whatIfFactors.industryRisk - 100) * 0.08

    const newScore = Math.max(
      0,
      Math.min(100, baseScore + revenueImpact + debtImpact + liquidityImpact + industryImpact),
    )
    return Math.round(newScore)
  }

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "Low":
        return "text-green-500"
      case "Medium":
        return "text-yellow-500"
      case "High":
        return "text-red-500"
      default:
        return "text-gray-500"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "Completed":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "Processing":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "Pending":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
      case "Rejected":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const formatFileSize = (mb: number) => {
    return `${mb} MB`
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/dashboard?view=clients">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Applications
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{applicantData.entityName}</h1>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Building2 className="h-4 w-4" />
                  {applicantData.sector}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {applicantData.country}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(applicantData.submittedAt)}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className={getStatusColor(applicantData.status)}>{applicantData.status}</Badge>
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button variant="outline" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Risk Score</p>
                  <p className={`text-2xl font-bold ${getRiskColor(applicantData.riskLevel)}`}>
                    {applicantData.riskScore}
                  </p>
                  <p className="text-xs text-muted-foreground">{applicantData.riskLevel} Risk</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                  <AlertTriangle className={`h-6 w-6 ${getRiskColor(applicantData.riskLevel)}`} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Application Volume</p>
                  <p className="text-2xl font-bold text-foreground">${applicantData.applicationVolume}M</p>
                  <p className="text-xs text-green-500 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +12% vs avg
                  </p>
                </div>
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Approval Probability</p>
                  <p className="text-2xl font-bold text-foreground">{applicantData.approvalProbability}%</p>
                  <div className="mt-2">
                    <Progress value={applicantData.approvalProbability} className="h-2" />
                  </div>
                </div>
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Processing Time</p>
                  <p className="text-2xl font-bold text-foreground">{applicantData.processingTime}h</p>
                  <p className="text-xs text-green-500 flex items-center gap-1">
                    <TrendingDown className="h-3 w-3" />
                    -0.3h vs avg
                  </p>
                </div>
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-purple-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="risk-analysis">
              <Brain className="h-4 w-4 mr-2" />
              Risk Analysis
            </TabsTrigger>
            <TabsTrigger value="financials">
              <BarChart3 className="h-4 w-4 mr-2" />
              Financials
            </TabsTrigger>
            <TabsTrigger value="compliance">
              <Shield className="h-4 w-4 mr-2" />
              Compliance
            </TabsTrigger>
            <TabsTrigger value="documents">
              <FileText className="h-4 w-4 mr-2" />
              Documents
            </TabsTrigger>
            <TabsTrigger value="what-if">
              <Calculator className="h-4 w-4 mr-2" />
              What-If
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Risk Assessment Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-center mb-6">
                      <RiskGaugeChart score={applicantData.riskScore} size={200} />
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-green-500">45%</p>
                        <p className="text-sm text-muted-foreground">Low Risk Factors</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-yellow-500">38%</p>
                        <p className="text-sm text-muted-foreground">Medium Risk Factors</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-red-500">17%</p>
                        <p className="text-sm text-muted-foreground">High Risk Factors</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Application Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">Application Submitted</p>
                          <p className="text-xs text-muted-foreground">{formatDate(applicantData.submittedAt)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">Initial Review Completed</p>
                          <p className="text-xs text-muted-foreground">Jan 15, 2024 at 11:45 AM</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">Risk Analysis Completed</p>
                          <p className="text-xs text-muted-foreground">Jan 15, 2024 at 2:30 PM</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">Final Review</p>
                          <p className="text-xs text-muted-foreground">{formatDate(applicantData.lastUpdated)}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Application Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Application ID</p>
                      <p className="font-medium">{applicantData.id}</p>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-sm text-muted-foreground">Assigned Analyst</p>
                      <p className="font-medium">{applicantData.assignedAnalyst}</p>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-sm text-muted-foreground">Compliance Status</p>
                      <Badge
                        className={
                          applicantData.complianceStatus === "Passed"
                            ? "bg-green-500/10 text-green-500 border-green-500/20"
                            : applicantData.complianceStatus === "Failed"
                              ? "bg-red-500/10 text-red-500 border-red-500/20"
                              : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                        }
                      >
                        {applicantData.complianceStatus}
                      </Badge>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-sm text-muted-foreground">Last Updated</p>
                      <p className="font-medium">{formatDate(applicantData.lastUpdated)}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start bg-transparent" variant="outline">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve Application
                    </Button>
                    <Button className="w-full justify-start bg-transparent" variant="outline">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Request More Info
                    </Button>
                    <Button className="w-full justify-start bg-transparent" variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Generate Report
                    </Button>
                    <Button className="w-full justify-start bg-transparent" variant="outline">
                      <Users className="h-4 w-4 mr-2" />
                      Assign Reviewer
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="risk-analysis" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-blue-500" />
                    AI-Powered Risk Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoadingAnalysis ? (
                    <div className="space-y-4">
                      <div className="h-4 bg-muted animate-pulse rounded"></div>
                      <div className="h-4 bg-muted animate-pulse rounded w-3/4"></div>
                      <div className="h-4 bg-muted animate-pulse rounded w-1/2"></div>
                    </div>
                  ) : llmAnalysis ? (
                    <div className="prose prose-sm max-w-none">
                      <div className="whitespace-pre-line text-sm text-foreground">{llmAnalysis.riskAnalysis}</div>
                    </div>
                  ) : (
                    <p className="text-muted-foreground">AI analysis unavailable</p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Risk Factors Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-center mb-6">
                      <RiskGaugeChart score={applicantData.riskScore} size={180} />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Financial Stability</span>
                        <div className="flex items-center gap-2">
                          <Progress value={75} className="w-20 h-2" />
                          <span className="text-sm text-green-500">75</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Industry Risk</span>
                        <div className="flex items-center gap-2">
                          <Progress value={60} className="w-20 h-2" />
                          <span className="text-sm text-yellow-500">60</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Geographic Risk</span>
                        <div className="flex items-center gap-2">
                          <Progress value={45} className="w-20 h-2" />
                          <span className="text-sm text-red-500">45</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Regulatory Compliance</span>
                        <div className="flex items-center gap-2">
                          <Progress value={85} className="w-20 h-2" />
                          <span className="text-sm text-green-500">85</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="financials" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-blue-500" />
                  AI Financial Health Assessment
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoadingAnalysis ? (
                  <div className="space-y-4">
                    <div className="h-4 bg-muted animate-pulse rounded"></div>
                    <div className="h-4 bg-muted animate-pulse rounded w-3/4"></div>
                    <div className="h-4 bg-muted animate-pulse rounded w-1/2"></div>
                  </div>
                ) : llmAnalysis ? (
                  <div className="prose prose-sm max-w-none">
                    <div className="whitespace-pre-line text-sm text-foreground">{llmAnalysis.financialHealth}</div>
                  </div>
                ) : (
                  <p className="text-muted-foreground">Financial analysis unavailable</p>
                )}
              </CardContent>
            </Card>
            <FinancialMetrics />
          </TabsContent>

          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-blue-500" />
                  AI Compliance Assessment
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoadingAnalysis ? (
                  <div className="space-y-4">
                    <div className="h-4 bg-muted animate-pulse rounded"></div>
                    <div className="h-4 bg-muted animate-pulse rounded w-3/4"></div>
                    <div className="h-4 bg-muted animate-pulse rounded w-1/2"></div>
                  </div>
                ) : llmAnalysis ? (
                  <div className="prose prose-sm max-w-none">
                    <div className="whitespace-pre-line text-sm text-foreground">
                      {llmAnalysis.complianceAssessment}
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground">Compliance analysis unavailable</p>
                )}
              </CardContent>
            </Card>
            <ComplianceChecks />
          </TabsContent>

          <TabsContent value="documents">
            <DocumentViewer documents={applicantData.documents} />
          </TabsContent>

          <TabsContent value="what-if" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Interactive Risk Simulator</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Revenue Change (%)</Label>
                      <Slider
                        value={[whatIfFactors.revenue]}
                        onValueChange={(value) => setWhatIfFactors((prev) => ({ ...prev, revenue: value[0] }))}
                        min={50}
                        max={150}
                        step={5}
                        className="mt-2"
                      />
                      <p className="text-sm text-muted-foreground mt-1">{whatIfFactors.revenue}% of current</p>
                    </div>

                    <div>
                      <Label>Debt Ratio Change (%)</Label>
                      <Slider
                        value={[whatIfFactors.debtRatio]}
                        onValueChange={(value) => setWhatIfFactors((prev) => ({ ...prev, debtRatio: value[0] }))}
                        min={50}
                        max={150}
                        step={5}
                        className="mt-2"
                      />
                      <p className="text-sm text-muted-foreground mt-1">{whatIfFactors.debtRatio}% of current</p>
                    </div>

                    <div>
                      <Label>Current Ratio Change (%)</Label>
                      <Slider
                        value={[whatIfFactors.currentRatio]}
                        onValueChange={(value) => setWhatIfFactors((prev) => ({ ...prev, currentRatio: value[0] }))}
                        min={50}
                        max={150}
                        step={5}
                        className="mt-2"
                      />
                      <p className="text-sm text-muted-foreground mt-1">{whatIfFactors.currentRatio}% of current</p>
                    </div>

                    <div>
                      <Label>Industry Risk (%)</Label>
                      <Slider
                        value={[whatIfFactors.industryRisk]}
                        onValueChange={(value) => setWhatIfFactors((prev) => ({ ...prev, industryRisk: value[0] }))}
                        min={50}
                        max={150}
                        step={5}
                        className="mt-2"
                      />
                      <p className="text-sm text-muted-foreground mt-1">{whatIfFactors.industryRisk}% of current</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Projected Risk Score:</span>
                      <span className="text-2xl font-bold text-blue-500">{calculateWhatIfScore()}</span>
                    </div>
                    <Progress value={calculateWhatIfScore()} className="mt-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-blue-500" />
                    AI-Generated Scenarios
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoadingAnalysis ? (
                    <div className="space-y-4">
                      <div className="h-20 bg-muted animate-pulse rounded"></div>
                      <div className="h-20 bg-muted animate-pulse rounded"></div>
                      <div className="h-20 bg-muted animate-pulse rounded"></div>
                    </div>
                  ) : llmAnalysis ? (
                    <div className="space-y-4">
                      {JSON.parse(llmAnalysis.whatIfScenarios).map((scenario: any, index: number) => (
                        <div key={index} className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">{scenario.name}</h4>
                            <Badge variant={scenario.riskImpact.startsWith("+") ? "destructive" : "default"}>
                              {scenario.riskImpact}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{scenario.description}</p>
                          <p className="text-xs text-muted-foreground">
                            Affects: {scenario.affectedMetrics.join(", ")}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">Scenario analysis unavailable</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
