"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowLeft,
  Building2,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText,
  Upload,
  Download,
  Eye,
  Calculator,
  Shield,
  DollarSign,
  BarChart3,
  Clock,
  User,
  Globe,
  Zap,
} from "lucide-react"
import type { CreditRiskData } from "@/types/credit-risk"
import { db } from "@/lib/sqlite-db"

interface ClientDetailViewProps {
  client: CreditRiskData
  evaluation: any
  onBack: () => void
  isEvaluating: boolean
  isNewApplication?: boolean // Added prop to determine if this is a new application
}

export function ClientDetailView({
  client,
  evaluation,
  onBack,
  isEvaluating,
  isNewApplication = false,
}: ClientDetailViewProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [whatIfScenarios, setWhatIfScenarios] = useState<any>({})
  const [llmAnalysis, setLlmAnalysis] = useState<any>(null)
  const [isGeneratingAnalysis, setIsGeneratingAnalysis] = useState(false)
  const [finalDecision, setFinalDecision] = useState<string>("Pending") // Added state for final decision

  // Initialize what-if scenarios with current values
  useEffect(() => {
    if (client) {
      setWhatIfScenarios({
        revenue_usd_m: Number.parseFloat(client.revenue_usd_m),
        ebitda_margin_pct: Number.parseFloat(client.ebitda_margin_pct),
        debt_to_equity: Number.parseFloat(client.debt_to_equity),
        current_ratio: Number.parseFloat(client.current_ratio),
        interest_coverage: Number.parseFloat(client.interest_coverage),
      })
    }
  }, [client])

  const handleApprove = () => {
    setFinalDecision("Approved")
    db.updateApplicationStatus(client.entity_id, "approved")
  }

  const handleReject = () => {
    setFinalDecision("Rejected")
    db.updateApplicationStatus(client.entity_id, "rejected")
  }

  const getRiskColor = (risk: string) => {
    switch (risk?.toLowerCase()) {
      case "low":
        return { bg: "bg-green-500", text: "text-green-500", border: "border-green-500" }
      case "medium":
        return { bg: "bg-yellow-500", text: "text-yellow-500", border: "border-yellow-500" }
      case "high":
        return { bg: "bg-red-500", text: "text-red-500", border: "border-red-500" }
      default:
        return { bg: "bg-muted", text: "text-muted-foreground", border: "border-muted" }
    }
  }

  const getFactorIcon = (evaluation: string) => {
    switch (evaluation?.toLowerCase()) {
      case "low":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "medium":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "high":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  const generateLLMAnalysis = async () => {
    setIsGeneratingAnalysis(true)
    try {
      const response = await fetch("/api/llm-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client,
          evaluation,
          context: "comprehensive_analysis",
        }),
      })
      const result = await response.json()
      setLlmAnalysis(result)
    } catch (error) {
      console.error("LLM analysis failed:", error)
      // Fallback to mock analysis
      setLlmAnalysis({
        insights:
          "Based on comprehensive analysis, this client shows balanced risk profile with opportunities for improvement in liquidity management.",
        recommendations: [
          "Monitor cash flow patterns closely",
          "Consider debt restructuring options",
          "Implement stronger governance controls",
        ],
        keyRisks: ["Industry cyclicality exposure", "Geographic concentration risk", "Regulatory compliance gaps"],
      })
    } finally {
      setIsGeneratingAnalysis(false)
    }
  }

  const calculateWhatIfRisk = () => {
    // Simple risk calculation based on modified scenarios
    const factors = [
      whatIfScenarios.revenue_usd_m >= 1000 ? "Low" : whatIfScenarios.revenue_usd_m >= 500 ? "Medium" : "High",
      whatIfScenarios.ebitda_margin_pct >= 15 ? "Low" : whatIfScenarios.ebitda_margin_pct >= 8 ? "Medium" : "High",
      whatIfScenarios.debt_to_equity <= 1.0 ? "Low" : whatIfScenarios.debt_to_equity <= 2.5 ? "Medium" : "High",
      whatIfScenarios.current_ratio >= 1.5 ? "Low" : whatIfScenarios.current_ratio >= 1.0 ? "Medium" : "High",
      whatIfScenarios.interest_coverage >= 3.0 ? "Low" : whatIfScenarios.interest_coverage >= 1.5 ? "Medium" : "High",
    ]

    const lowCount = factors.filter((f) => f === "Low").length
    const highCount = factors.filter((f) => f === "High").length

    if (highCount > lowCount) return "High"
    if (lowCount > highCount) return "Low"
    return "Medium"
  }

  const riskColors = evaluation ? getRiskColor(evaluation.final_evaluation) : getRiskColor("medium")
  const whatIfRisk = calculateWhatIfRisk()
  const whatIfColors = getRiskColor(whatIfRisk)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value * 1000000)
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`
  }

  if (isEvaluating) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack} className="p-2">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-foreground">{client.entity_name}</h2>
              <p className="text-muted-foreground">
                {client.sector} • {client.country}
              </p>
            </div>
          </div>
        </div>

        <Card>
          <CardContent className="p-12 text-center">
            <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">Evaluating Credit Risk</h3>
            <p className="text-muted-foreground">Analyzing financial factors and generating LLM insights...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="p-2">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Building2 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-foreground">{client.entity_name}</h2>
            <p className="text-muted-foreground">
              {client.sector} • {client.country}
            </p>
          </div>
        </div>
        {isNewApplication && (
          <div className="ml-auto flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={handleApprove}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Approve
            </Button>
            <Button variant="destructive" size="sm" onClick={handleReject}>
              <XCircle className="h-4 w-4 mr-2" />
              Reject
            </Button>
          </div>
        )}
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="risk-analysis">Risk Analysis</TabsTrigger>
          <TabsTrigger value="financials">Financials</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="what-if">What-If</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Risk Gauge */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Risk Score
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      className="text-muted"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${evaluation?.final_evaluation === "Low" ? 75 : evaluation?.final_evaluation === "Medium" ? 50 : 25} 251.2`}
                      className={riskColors.text}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className={`text-2xl font-bold ${riskColors.text}`}>
                        {evaluation?.final_evaluation || "N/A"}
                      </div>
                      <div className="text-xs text-muted-foreground">Risk</div>
                    </div>
                  </div>
                </div>
                <Badge className={`${riskColors.bg} text-white border-0 px-4 py-1`}>
                  {evaluation?.final_evaluation || "Not Assessed"} Risk
                </Badge>
              </CardContent>
            </Card>

            {/* Key Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Key Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Loan Amount</div>
                    <div className="text-2xl font-bold">{formatCurrency(Number.parseFloat(client.revenue_usd_m))}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Approval Probability</div>
                    <div className="font-semibold text-green-600">
                      {evaluation?.final_evaluation === "Low"
                        ? "85%"
                        : evaluation?.final_evaluation === "Medium"
                          ? "65%"
                          : "25%"}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Processing Time</div>
                    <div className="font-semibold">3-5 days</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Interest Rate</div>
                    <div className="font-semibold">
                      {evaluation?.final_evaluation === "Low"
                        ? "4.5%"
                        : evaluation?.final_evaluation === "Medium"
                          ? "6.2%"
                          : "8.9%"}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Application Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Application Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">Submitted</div>
                      <div className="text-xs text-muted-foreground">2 days ago</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">Under Review</div>
                      <div className="text-xs text-muted-foreground">1 day ago</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">Risk Assessment</div>
                      <div className="text-xs text-muted-foreground">In progress</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full ${finalDecision === "Pending" ? "bg-muted" : finalDecision === "Approved" ? "bg-green-500" : "bg-red-500"}`}
                    ></div>
                    <div className="flex-1">
                      <div
                        className={`text-sm font-medium ${finalDecision === "Pending" ? "text-muted-foreground" : ""}`}
                      >
                        Final Decision
                      </div>
                      <div
                        className={`text-xs ${finalDecision === "Pending" ? "text-muted-foreground" : finalDecision === "Approved" ? "text-green-600" : "text-red-600"}`}
                      >
                        {finalDecision}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Company Details & Analyst */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Company Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Industry</div>
                    <div className="font-medium">{client.sector}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Country</div>
                    <div className="font-medium flex items-center gap-1">
                      <Globe className="h-4 w-4" />
                      {client.country}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Years in Operation</div>
                    <div className="font-medium">{client.years_in_operation} years</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Ownership Type</div>
                    <div className="font-medium">{client.ownership_type}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Assigned Analyst
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">Sarah Johnson</div>
                    <div className="text-sm text-muted-foreground">Senior Credit Analyst</div>
                    <div className="text-xs text-muted-foreground">sarah.johnson@creditrisk.com</div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="text-sm text-muted-foreground mb-2">Analysis Notes</div>
                  <Textarea placeholder="Add notes about this client..." className="min-h-[80px]" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* LLM Analysis Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                AI-Powered Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!llmAnalysis ? (
                <div className="text-center py-8">
                  <Button onClick={generateLLMAnalysis} disabled={isGeneratingAnalysis}>
                    {isGeneratingAnalysis ? (
                      <>
                        <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full mr-2"></div>
                        Generating Analysis...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4 mr-2" />
                        Generate AI Analysis
                      </>
                    )}
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    Get comprehensive AI-powered insights and recommendations
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Key Insights</h4>
                    <p className="text-sm text-muted-foreground">{llmAnalysis.insights}</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2 text-green-600">Recommendations</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {llmAnalysis.recommendations?.map((rec: string, index: number) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2 text-red-600">Key Risks</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {llmAnalysis.keyRisks?.map((risk: string, index: number) => (
                          <li key={index} className="flex items-start gap-2">
                            <AlertTriangle className="h-3 w-3 text-red-500 mt-0.5 flex-shrink-0" />
                            {risk}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {evaluation && (
            <div className="flex justify-center gap-4 pt-6">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 px-8" onClick={handleApprove}>
                <CheckCircle className="h-5 w-5 mr-2" />
                Approve
              </Button>
              <Button variant="destructive" size="lg" className="px-8" onClick={handleReject}>
                <XCircle className="h-5 w-5 mr-2" />
                Reject
              </Button>
            </div>
          )}
        </TabsContent>

        {/* Risk Analysis Tab */}
        <TabsContent value="risk-analysis" className="space-y-6">
          {evaluation && (
            <>
              {/* Risk Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Risk Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {evaluation.factors.map((factor: any, index: number) => {
                      const factorColors = getRiskColor(factor.evaluation)
                      return (
                        <div key={index} className="p-4 rounded-lg border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">
                              {factor.factor.replace(/_/g, " ").replace(/pct/g, "%").replace(/usd m/g, "USD M")}
                            </span>
                            {getFactorIcon(factor.evaluation)}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-muted rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${factorColors.bg}`}
                                style={{
                                  width:
                                    factor.evaluation === "Low"
                                      ? "25%"
                                      : factor.evaluation === "Medium"
                                        ? "60%"
                                        : "90%",
                                }}
                              ></div>
                            </div>
                            <Badge variant="outline" className={`text-xs ${factorColors.text}`}>
                              {factor.evaluation}
                            </Badge>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Risk Factor Charts */}
              <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Financial Stability</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>EBITDA Margin</span>
                          <span>{client.ebitda_margin_pct}%</span>
                        </div>
                        <Progress value={Math.min(Number.parseFloat(client.ebitda_margin_pct) * 2, 100)} />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Current Ratio</span>
                          <span>{client.current_ratio}</span>
                        </div>
                        <Progress value={Math.min(Number.parseFloat(client.current_ratio) * 50, 100)} />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Interest Coverage</span>
                          <span>{client.interest_coverage}x</span>
                        </div>
                        <Progress value={Math.min(Number.parseFloat(client.interest_coverage) * 10, 100)} />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Industry & Geographic Risk</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Country Risk Score</span>
                          <span>{client.country_risk_0_100}/100</span>
                        </div>
                        <Progress value={Number.parseFloat(client.country_risk_0_100)} />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Industry Cyclicality</span>
                          <span>{client.industry_cyclicality}</span>
                        </div>
                        <Progress
                          value={
                            client.industry_cyclicality === "Low"
                              ? 25
                              : client.industry_cyclicality === "Medium"
                                ? 60
                                : 90
                          }
                        />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>FX Revenue Exposure</span>
                          <span>{client.fx_revenue_pct}%</span>
                        </div>
                        <Progress value={Number.parseFloat(client.fx_revenue_pct)} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </TabsContent>

        {/* Financials Tab */}
        <TabsContent value="financials" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Revenue & Profitability</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Revenue</div>
                    <div className="text-2xl font-bold">{formatCurrency(Number.parseFloat(client.revenue_usd_m))}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">3Y CAGR</div>
                    <div
                      className={`text-2xl font-bold flex items-center gap-1 ${
                        Number.parseFloat(client.revenue_cagr_3y_pct) >= 0 ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {Number.parseFloat(client.revenue_cagr_3y_pct) >= 0 ? (
                        <TrendingUp className="h-5 w-5" />
                      ) : (
                        <TrendingDown className="h-5 w-5" />
                      )}
                      {formatPercentage(Number.parseFloat(client.revenue_cagr_3y_pct))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">EBITDA Margin</div>
                    <div className="text-xl font-semibold">
                      {formatPercentage(Number.parseFloat(client.ebitda_margin_pct))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">EBIT Margin</div>
                    <div className="text-xl font-semibold">
                      {formatPercentage(Number.parseFloat(client.ebit_margin_pct))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Balance Sheet</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Total Assets</div>
                    <div className="text-xl font-semibold">
                      {formatCurrency(Number.parseFloat(client.total_assets_usd_m))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Equity</div>
                    <div className="text-xl font-semibold">
                      {formatCurrency(Number.parseFloat(client.equity_usd_m))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Net Debt</div>
                    <div className="text-xl font-semibold">
                      {formatCurrency(Number.parseFloat(client.net_debt_usd_m))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Cash</div>
                    <div className="text-xl font-semibold">{formatCurrency(Number.parseFloat(client.cash_usd_m))}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Key Financial Ratios</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <div className="text-2xl font-bold text-primary">{client.debt_to_equity}</div>
                  <div className="text-sm text-muted-foreground">Debt-to-Equity</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <div className="text-2xl font-bold text-primary">{client.current_ratio}</div>
                  <div className="text-sm text-muted-foreground">Current Ratio</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <div className="text-2xl font-bold text-primary">{client.quick_ratio}</div>
                  <div className="text-sm text-muted-foreground">Quick Ratio</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <div className="text-2xl font-bold text-primary">{client.dscr}</div>
                  <div className="text-sm text-muted-foreground">DSCR</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Compliance Tab */}
        <TabsContent value="compliance" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Regulatory Compliance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 border border-green-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">AML Verification</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Passed</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 border border-green-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">KYC Documentation</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Complete</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <span className="text-sm font-medium">Sanctions Screening</span>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800">Review Required</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Governance & Audit</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Governance Score</span>
                    <span>{client.governance_score_0_100}/100</span>
                  </div>
                  <Progress value={Number.parseFloat(client.governance_score_0_100)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Auditor Tier</div>
                    <div className="font-medium">{client.auditor_tier}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Financials Audited</div>
                    <div className="font-medium">{client.financials_audited}</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">ESG Controversies (3Y)</div>
                    <div className="font-medium">{client.esg_controversies_3y}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Legal Disputes</div>
                    <div className="font-medium">{client.legal_disputes_open}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Document Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-blue-500" />
                    <div>
                      <div className="font-medium">Financial Statements 2023</div>
                      <div className="text-sm text-muted-foreground">PDF • 2.4 MB • Uploaded 2 days ago</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-green-500" />
                    <div>
                      <div className="font-medium">Tax Returns 2022-2023</div>
                      <div className="text-sm text-muted-foreground">PDF • 1.8 MB • Uploaded 1 day ago</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-purple-500" />
                    <div>
                      <div className="font-medium">Business Registration</div>
                      <div className="text-sm text-muted-foreground">PDF • 0.5 MB • Uploaded 3 days ago</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>

                <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
                  <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <div className="text-sm font-medium mb-1">Upload Additional Documents</div>
                  <div className="text-xs text-muted-foreground mb-4">Drag and drop files here or click to browse</div>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Choose Files
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* What-If Tab */}
        <TabsContent value="what-if" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                What-If Scenario Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                  <h4 className="font-medium">Adjust Key Metrics</h4>

                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm">Revenue (USD M): {whatIfScenarios.revenue_usd_m?.toFixed(0)}</Label>
                      <Slider
                        value={[whatIfScenarios.revenue_usd_m || 0]}
                        onValueChange={(value) => setWhatIfScenarios((prev) => ({ ...prev, revenue_usd_m: value[0] }))}
                        max={5000}
                        min={100}
                        step={50}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label className="text-sm">
                        EBITDA Margin (%): {whatIfScenarios.ebitda_margin_pct?.toFixed(1)}
                      </Label>
                      <Slider
                        value={[whatIfScenarios.ebitda_margin_pct || 0]}
                        onValueChange={(value) =>
                          setWhatIfScenarios((prev) => ({ ...prev, ebitda_margin_pct: value[0] }))
                        }
                        max={50}
                        min={-10}
                        step={0.5}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label className="text-sm">Debt-to-Equity: {whatIfScenarios.debt_to_equity?.toFixed(2)}</Label>
                      <Slider
                        value={[whatIfScenarios.debt_to_equity || 0]}
                        onValueChange={(value) => setWhatIfScenarios((prev) => ({ ...prev, debt_to_equity: value[0] }))}
                        max={5}
                        min={0}
                        step={0.1}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label className="text-sm">Current Ratio: {whatIfScenarios.current_ratio?.toFixed(2)}</Label>
                      <Slider
                        value={[whatIfScenarios.current_ratio || 0]}
                        onValueChange={(value) => setWhatIfScenarios((prev) => ({ ...prev, current_ratio: value[0] }))}
                        max={3}
                        min={0.5}
                        step={0.1}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label className="text-sm">
                        Interest Coverage: {whatIfScenarios.interest_coverage?.toFixed(1)}
                      </Label>
                      <Slider
                        value={[whatIfScenarios.interest_coverage || 0]}
                        onValueChange={(value) =>
                          setWhatIfScenarios((prev) => ({ ...prev, interest_coverage: value[0] }))
                        }
                        max={10}
                        min={0.5}
                        step={0.1}
                        className="mt-2"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Impact Analysis</h4>

                  <Card className="p-4">
                    <div className="text-center">
                      <div className="relative w-24 h-24 mx-auto mb-4">
                        <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r="35"
                            stroke="currentColor"
                            strokeWidth="10"
                            fill="none"
                            className="text-muted"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="35"
                            stroke="currentColor"
                            strokeWidth="10"
                            fill="none"
                            strokeDasharray={`${whatIfRisk === "Low" ? 65 : whatIfRisk === "Medium" ? 45 : 25} 220`}
                            className={whatIfColors.text}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <div className={`text-lg font-bold ${whatIfColors.text}`}>{whatIfRisk}</div>
                            <div className="text-xs text-muted-foreground">Risk</div>
                          </div>
                        </div>
                      </div>
                      <Badge className={`${whatIfColors.bg} text-white border-0`}>Projected Risk: {whatIfRisk}</Badge>
                    </div>
                  </Card>

                  <div className="space-y-2">
                    <div className="text-sm font-medium">Key Changes:</div>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <div>
                        • Revenue impact:{" "}
                        {(
                          ((whatIfScenarios.revenue_usd_m - Number.parseFloat(client.revenue_usd_m)) /
                            Number.parseFloat(client.revenue_usd_m)) *
                          100
                        ).toFixed(1)}
                        %
                      </div>
                      <div>
                        • Margin change:{" "}
                        {(whatIfScenarios.ebitda_margin_pct - Number.parseFloat(client.ebitda_margin_pct)).toFixed(1)}pp
                      </div>
                      <div>
                        • Leverage change:{" "}
                        {(whatIfScenarios.debt_to_equity - Number.parseFloat(client.debt_to_equity)).toFixed(2)}
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full bg-transparent"
                    onClick={() =>
                      setWhatIfScenarios({
                        revenue_usd_m: Number.parseFloat(client.revenue_usd_m),
                        ebitda_margin_pct: Number.parseFloat(client.ebitda_margin_pct),
                        debt_to_equity: Number.parseFloat(client.debt_to_equity),
                        current_ratio: Number.parseFloat(client.current_ratio),
                        interest_coverage: Number.parseFloat(client.interest_coverage),
                      })
                    }
                  >
                    Reset to Original Values
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
