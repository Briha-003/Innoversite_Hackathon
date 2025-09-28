"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, AlertTriangle, CheckCircle, XCircle, Building2 } from "lucide-react"
import type { CreditRiskData } from "@/types/credit-risk"

interface RiskGaugeProps {
  client: CreditRiskData
  evaluation: any
  onBack: () => void
  isEvaluating: boolean
}

export function RiskGauge({ client, evaluation, onBack, isEvaluating }: RiskGaugeProps) {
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

  const riskColors = evaluation ? getRiskColor(evaluation.final_evaluation) : getRiskColor("medium")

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

      {isEvaluating ? (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">Evaluating Credit Risk</h3>
            <p className="text-muted-foreground">Analyzing 23 financial factors...</p>
          </CardContent>
        </Card>
      ) : evaluation ? (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Risk Gauge */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Risk Assessment</CardTitle>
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
                    strokeDasharray={`${evaluation.final_evaluation === "Low" ? 75 : evaluation.final_evaluation === "Medium" ? 50 : 25} 251.2`}
                    className={riskColors.text}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${riskColors.text}`}>{evaluation.final_evaluation}</div>
                    <div className="text-xs text-muted-foreground">Risk</div>
                  </div>
                </div>
              </div>
              <Badge className={`${riskColors.bg} text-white border-0 px-4 py-1`}>
                {evaluation.final_evaluation} Risk
              </Badge>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Risk Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-4">{evaluation.summary}</p>
              {evaluation.investment_risk && (
                <div className="mb-4 p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Investment Portfolio Risk</span>
                    <Badge variant="outline" className={`text-xs ${getRiskColor(evaluation.investment_risk).text}`}>
                      {evaluation.investment_risk}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{evaluation.investment_summary}</p>
                </div>
              )}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-500">
                    {evaluation.factors.filter((f: any) => f.evaluation === "Low").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Low Risk</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-500">
                    {evaluation.factors.filter((f: any) => f.evaluation === "Medium").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Medium Risk</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-500">
                    {evaluation.factors.filter((f: any) => f.evaluation === "High").length}
                  </div>
                  <div className="text-sm text-muted-foreground">High Risk</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Factor Breakdown */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Factor Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {evaluation.factors.map((factor: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-2">
                      {getFactorIcon(factor.evaluation)}
                      <span className="text-sm font-medium truncate">
                        {factor.factor.replace(/_/g, " ").replace(/pct/g, "%").replace(/usd m/g, "USD M")}
                      </span>
                    </div>
                    <Badge variant="outline" className={`text-xs ${getRiskColor(factor.evaluation).text}`}>
                      {factor.evaluation}
                    </Badge>
                  </div>
                ))}
              </div>
              {evaluation.investment_data && evaluation.investment_data.length > 0 && (
                <div className="mt-6 pt-6 border-t">
                  <h4 className="text-sm font-medium mb-3">
                    Investment Holdings ({evaluation.investment_data.length})
                  </h4>
                  <div className="grid gap-2 max-h-48 overflow-y-auto">
                    {evaluation.investment_data.slice(0, 10).map((investment: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-2 rounded bg-muted/30 text-xs">
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{investment.issuer_name}</div>
                          <div className="text-muted-foreground">
                            {investment.instrument_type} • {investment.rating}
                          </div>
                        </div>
                        <div className="text-right ml-2">
                          <div className="font-medium">
                            ${Number.parseFloat(investment.market_value_usd_m || 0).toFixed(1)}M
                          </div>
                          <div className="text-muted-foreground">{investment.liquidity_bucket}</div>
                        </div>
                      </div>
                    ))}
                    {evaluation.investment_data.length > 10 && (
                      <div className="text-center text-xs text-muted-foreground py-2">
                        +{evaluation.investment_data.length - 10} more holdings
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <h3 className="text-lg font-semibold mb-2">Ready to Evaluate</h3>
            <p className="text-muted-foreground mb-4">
              Click the evaluate button to assess credit risk for this client.
            </p>
            <Button onClick={() => window.location.reload()}>Start Evaluation</Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
