"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, DollarSign, Percent } from "lucide-react"

const financialData = {
  revenue: { current: 125.6, previous: 118.2, unit: "M" },
  profitMargin: { current: 18.5, previous: 16.2, unit: "%" },
  debtToEquity: { current: 0.65, previous: 0.72, unit: "" },
  currentRatio: { current: 2.1, previous: 1.9, unit: "" },
  roa: { current: 12.3, previous: 11.8, unit: "%" },
  roe: { current: 15.7, previous: 14.2, unit: "%" },
}

export function FinancialMetrics() {
  const formatChange = (current: number, previous: number) => {
    const change = ((current - previous) / previous) * 100
    return {
      value: Math.abs(change).toFixed(1),
      isPositive: change > 0,
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Key Financial Ratios</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Revenue</span>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">
                ${financialData.revenue.current}
                {financialData.revenue.unit}
              </div>
              <div className="flex items-center gap-1 text-xs">
                {formatChange(financialData.revenue.current, financialData.revenue.previous).isPositive ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <span
                  className={
                    formatChange(financialData.revenue.current, financialData.revenue.previous).isPositive
                      ? "text-green-500"
                      : "text-red-500"
                  }
                >
                  {formatChange(financialData.revenue.current, financialData.revenue.previous).value}%
                </span>
                <span className="text-muted-foreground">vs last year</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Profit Margin</span>
                <Percent className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">
                {financialData.profitMargin.current}
                {financialData.profitMargin.unit}
              </div>
              <div className="flex items-center gap-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-green-500">
                  +{formatChange(financialData.profitMargin.current, financialData.profitMargin.previous).value}%
                </span>
                <span className="text-muted-foreground">vs last year</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Debt-to-Equity</span>
              </div>
              <div className="text-2xl font-bold text-foreground">{financialData.debtToEquity.current}</div>
              <div className="flex items-center gap-1 text-xs">
                <TrendingDown className="h-3 w-3 text-green-500" />
                <span className="text-green-500">
                  -{formatChange(financialData.debtToEquity.previous, financialData.debtToEquity.current).value}%
                </span>
                <span className="text-muted-foreground">improvement</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-sm text-muted-foreground">Current Ratio</span>
              <div className="text-2xl font-bold text-foreground">{financialData.currentRatio.current}</div>
              <Progress value={financialData.currentRatio.current * 50} className="h-2" />
            </div>

            <div className="space-y-2">
              <span className="text-sm text-muted-foreground">ROA</span>
              <div className="text-2xl font-bold text-foreground">{financialData.roa.current}%</div>
              <Progress value={financialData.roa.current * 8} className="h-2" />
            </div>

            <div className="space-y-2">
              <span className="text-sm text-muted-foreground">ROE</span>
              <div className="text-2xl font-bold text-foreground">{financialData.roe.current}%</div>
              <Progress value={financialData.roe.current * 6} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Financial Health Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500 mb-2">A-</div>
              <div className="text-sm text-muted-foreground">Overall Grade</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground mb-2">85</div>
              <div className="text-sm text-muted-foreground">Liquidity Score</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground mb-2">78</div>
              <div className="text-sm text-muted-foreground">Profitability Score</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground mb-2">92</div>
              <div className="text-sm text-muted-foreground">Stability Score</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
