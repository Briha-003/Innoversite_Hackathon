"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, TrendingUp, TrendingDown, BarChart3, Download, RefreshCw } from "lucide-react"
import Link from "next/link"
import { RiskTrendChart } from "@/components/risk-trend-chart"
import { SectorAnalysis } from "@/components/sector-analysis"
import { GeographicDistribution } from "@/components/geographic-distribution"
import { PredictiveAnalytics } from "@/components/predictive-analytics"
import { PerformanceMetrics } from "@/components/performance-metrics"
import { RiskHeatmap } from "@/components/risk-heatmap"

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d")
  const [selectedMetric, setSelectedMetric] = useState("risk-score")
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simulate data refresh
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsRefreshing(false)
  }

  const handleExport = () => {
    // Generate sample data for export based on current timeRange
    const generateExportData = () => {
      const dataPoints = timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : timeRange === "90d" ? 90 : 365
      const data = []

      for (let i = 0; i < dataPoints; i++) {
        const date = new Date()
        date.setDate(date.getDate() - (dataPoints - i - 1))

        data.push({
          date: date.toISOString().split("T")[0],
          riskScore: (65 + Math.random() * 20 + Math.sin(i / 10) * 5).toFixed(2),
          applications: Math.floor(40 + Math.random() * 30),
          approvalRate: (70 + Math.random() * 15).toFixed(1),
          lowRiskApps: Math.floor((40 + Math.random() * 30) * 0.45),
          mediumRiskApps: Math.floor((40 + Math.random() * 30) * 0.38),
          highRiskApps: Math.floor((40 + Math.random() * 30) * 0.17),
        })
      }

      return data
    }

    const exportData = generateExportData()

    // Convert to CSV
    const headers = [
      "Date",
      "Risk Score",
      "Applications",
      "Approval Rate (%)",
      "Low Risk Apps",
      "Medium Risk Apps",
      "High Risk Apps",
    ]
    const csvContent = [
      headers.join(","),
      ...exportData.map((row) =>
        [
          row.date,
          row.riskScore,
          row.applications,
          row.approvalRate,
          row.lowRiskApps,
          row.mediumRiskApps,
          row.highRiskApps,
        ].join(","),
      ),
    ].join("\n")

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `analytics-data-${timeRange}-${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const keyInsights = [
    {
      title: "Risk Trend",
      value: "↓ 2.3%",
      description: "Average risk score decreased this month",
      trend: "positive",
    },
    {
      title: "Application Volume",
      value: "↑ 15.7%",
      description: "Significant increase in new applications",
      trend: "positive",
    },
    {
      title: "Approval Rate",
      value: "73.2%",
      description: "Stable approval rate maintained",
      trend: "neutral",
    },
    {
      title: "Processing Time",
      value: "↓ 0.8h",
      description: "Improved efficiency in processing",
      trend: "positive",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="https://bnp-credit-risk-gauge.vercel.app/dashboard?view=overview">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Analytics & Insights</h1>
              <p className="text-muted-foreground">Comprehensive portfolio risk analysis and trends</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">7 Days</SelectItem>
                <SelectItem value="30d">30 Days</SelectItem>
                <SelectItem value="90d">90 Days</SelectItem>
                <SelectItem value="1y">1 Year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Key Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {keyInsights.map((insight, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-muted-foreground">{insight.title}</h3>
                  {insight.trend === "positive" ? (
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  ) : insight.trend === "negative" ? (
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  ) : (
                    <BarChart3 className="h-4 w-4 text-blue-500" />
                  )}
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{insight.value}</div>
                <p className="text-xs text-muted-foreground">{insight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Analytics Tabs */}
        <Tabs defaultValue="trends" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="trends">Risk Trends</TabsTrigger>
            <TabsTrigger value="sectors">Sector Analysis</TabsTrigger>
            <TabsTrigger value="geography">Geographic</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="predictive">Predictive</TabsTrigger>
          </TabsList>

          <TabsContent value="trends" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RiskTrendChart timeRange={timeRange} />
              </div>
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Risk Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-green-500"></div>
                          <span className="text-sm">Low Risk</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">45%</div>
                          <div className="text-xs text-muted-foreground">562 apps</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                          <span className="text-sm">Medium Risk</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">38%</div>
                          <div className="text-xs text-muted-foreground">474 apps</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-red-500"></div>
                          <span className="text-sm">High Risk</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">17%</div>
                          <div className="text-xs text-muted-foreground">212 apps</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Monthly Comparison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">This Month</span>
                        <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">1,248 apps</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Last Month</span>
                        <Badge variant="outline">1,078 apps</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Growth</span>
                        <Badge className="bg-green-500/10 text-green-500 border-green-500/20">+15.7%</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="sectors">
            <SectorAnalysis timeRange={timeRange} />
          </TabsContent>

          <TabsContent value="geography">
            <GeographicDistribution timeRange={timeRange} />
          </TabsContent>

          <TabsContent value="performance">
            <PerformanceMetrics timeRange={timeRange} />
          </TabsContent>

          <TabsContent value="predictive">
            <PredictiveAnalytics />
          </TabsContent>
        </Tabs>

        {/* Risk Heatmap */}
        <div className="mt-8">
          <RiskHeatmap />
        </div>
      </div>
    </div>
  )
}
