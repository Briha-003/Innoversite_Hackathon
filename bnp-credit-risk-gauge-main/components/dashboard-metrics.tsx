"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Users, AlertTriangle, CheckCircle, Clock, DollarSign, Target } from "lucide-react"

export function DashboardMetrics() {
  const metrics = {
    totalApplications: 1247,
    totalChange: 12,
    totalVolume: 245.7, // in millions
    volumeChange: 8.3,
    greenPercent: 45,
    amberPercent: 38,
    redPercent: 17,
    avgApprovalProb: 73.2,
    probChange: 2.1,
    avgProcessingTime: 2.4, // in hours
    timeChange: -0.3,
    portfolioValue: 1.2, // in billions
    portfolioChange: 5.2,
    riskAdjustedReturn: 12.8,
    returnChange: 1.4,
    dailyTrend: [65, 68, 71, 69, 73, 75, 73],
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6">
      {/* Total Applications */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Applications</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{metrics.totalApplications.toLocaleString()}</div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <TrendingUp className="h-3 w-3 text-green-500" />
            <span className="text-green-500">+{metrics.totalChange}</span>
            <span>from yesterday</span>
          </div>
        </CardContent>
      </Card>

      {/* Total Volume */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Application Volume</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${metrics.totalVolume}M</div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <TrendingUp className="h-3 w-3 text-green-500" />
            <span className="text-green-500">+{metrics.volumeChange}%</span>
            <span>this week</span>
          </div>
        </CardContent>
      </Card>

      {/* Risk Distribution */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Risk Distribution</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Badge className="bg-green-500/10 text-green-500 border-green-500/20 text-xs">
                {metrics.greenPercent}% Low
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20 text-xs">
                {metrics.amberPercent}% Med
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <Badge className="bg-red-500/10 text-red-500 border-red-500/20 text-xs">{metrics.redPercent}% High</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Average Approval Rate */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Approval Rate</CardTitle>
          <CheckCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{metrics.avgApprovalProb}%</div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <TrendingUp className="h-3 w-3 text-green-500" />
            <span className="text-green-500">+{metrics.probChange}%</span>
            <span>this week</span>
          </div>
        </CardContent>
      </Card>

      {/* Processing Time */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Avg Processing</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{metrics.avgProcessingTime}h</div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <TrendingDown className="h-3 w-3 text-green-500" />
            <span className="text-green-500">{metrics.timeChange}h</span>
            <span>improvement</span>
          </div>
        </CardContent>
      </Card>

      {/* Portfolio Value */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Portfolio Value</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${metrics.portfolioValue}B</div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <TrendingUp className="h-3 w-3 text-green-500" />
            <span className="text-green-500">+{metrics.portfolioChange}%</span>
            <span>this month</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
