"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"
import { TrendingUp, AlertTriangle, Target, Brain } from "lucide-react"

const forecastData = [
  { month: "Jan", actual: 1247, predicted: 1250, confidence: 95 },
  { month: "Feb", actual: 1189, predicted: 1195, confidence: 94 },
  { month: "Mar", actual: 1356, predicted: 1340, confidence: 92 },
  { month: "Apr", actual: null, predicted: 1420, confidence: 89 },
  { month: "May", actual: null, predicted: 1485, confidence: 87 },
  { month: "Jun", actual: null, predicted: 1520, confidence: 85 },
]

const riskPredictions = [
  {
    category: "Technology Sector",
    currentRisk: 58,
    predictedRisk: 62,
    confidence: 87,
    trend: "increasing",
    factors: ["Market volatility", "Regulatory changes"],
  },
  {
    category: "Energy Sector",
    currentRisk: 75,
    predictedRisk: 71,
    confidence: 82,
    trend: "decreasing",
    factors: ["Commodity stabilization", "Policy support"],
  },
  {
    category: "Healthcare Sector",
    currentRisk: 62,
    predictedRisk: 59,
    confidence: 91,
    trend: "decreasing",
    factors: ["Strong fundamentals", "Growth outlook"],
  },
]

const modelInsights = [
  {
    title: "Model Performance",
    value: "96.2%",
    description: "Current accuracy rate",
    icon: Brain,
    trend: "stable",
  },
  {
    title: "Prediction Confidence",
    value: "87.3%",
    description: "Average confidence level",
    icon: Target,
    trend: "improving",
  },
  {
    title: "Early Warning Alerts",
    value: "12",
    description: "Active risk alerts",
    icon: AlertTriangle,
    trend: "attention",
  },
  {
    title: "Forecast Accuracy",
    value: "94.1%",
    description: "Historical prediction accuracy",
    icon: TrendingUp,
    trend: "excellent",
  },
]

export function PredictiveAnalytics() {
  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "increasing":
        return "text-red-500"
      case "decreasing":
        return "text-green-500"
      case "stable":
        return "text-blue-500"
      case "improving":
        return "text-green-500"
      case "attention":
        return "text-yellow-500"
      case "excellent":
        return "text-green-500"
      default:
        return "text-gray-500"
    }
  }

  const getTrendBadge = (trend: string) => {
    switch (trend) {
      case "increasing":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "decreasing":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "stable":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "improving":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "attention":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "excellent":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {modelInsights.map((insight, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <insight.icon className={`h-5 w-5 ${getTrendColor(insight.trend)}`} />
                <Badge className={getTrendBadge(insight.trend)}>{insight.trend}</Badge>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">{insight.title}</p>
                <p className="text-2xl font-bold text-foreground">{insight.value}</p>
                <p className="text-xs text-muted-foreground">{insight.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Application Volume Forecast</CardTitle>
            <p className="text-sm text-muted-foreground">Predicted application volumes for the next 3 months</p>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData}>
                  <defs>
                    <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      border: "1px solid #374151",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="actual"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#actualGradient)"
                    name="Actual"
                  />
                  <Area
                    type="monotone"
                    dataKey="predicted"
                    stroke="#10b981"
                    strokeDasharray="5 5"
                    fillOpacity={1}
                    fill="url(#predictedGradient)"
                    name="Predicted"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Risk Trend Predictions</CardTitle>
            <p className="text-sm text-muted-foreground">Sector-wise risk forecasts and key factors</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {riskPredictions.map((prediction, index) => (
                <div key={index} className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-foreground">{prediction.category}</h4>
                    <Badge className={getTrendBadge(prediction.trend)}>{prediction.trend}</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-3">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Current</p>
                      <p className="text-lg font-bold text-foreground">{prediction.currentRisk}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Predicted</p>
                      <p className={`text-lg font-bold ${getTrendColor(prediction.trend)}`}>
                        {prediction.predictedRisk}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Confidence</p>
                      <p className="text-lg font-bold text-foreground">{prediction.confidence}%</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Key Factors:</p>
                    <div className="flex flex-wrap gap-1">
                      {prediction.factors.map((factor, factorIndex) => (
                        <Badge key={factorIndex} variant="outline" className="text-xs">
                          {factor}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">AI Model Insights</CardTitle>
          <p className="text-sm text-muted-foreground">Machine learning model performance and recommendations</p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-foreground">Model Performance Metrics</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Precision</span>
                  <div className="flex items-center gap-2">
                    <Progress value={94} className="w-20 h-2" />
                    <span className="text-sm font-medium">94%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Recall</span>
                  <div className="flex items-center gap-2">
                    <Progress value={92} className="w-20 h-2" />
                    <span className="text-sm font-medium">92%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">F1 Score</span>
                  <div className="flex items-center gap-2">
                    <Progress value={93} className="w-20 h-2" />
                    <span className="text-sm font-medium">93%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">AUC-ROC</span>
                  <div className="flex items-center gap-2">
                    <Progress value={96} className="w-20 h-2" />
                    <span className="text-sm font-medium">96%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-medium text-foreground">Recommendations</h4>
              <div className="space-y-3">
                <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                  <p className="text-sm font-medium text-foreground">Model Retraining</p>
                  <p className="text-xs text-muted-foreground">
                    Consider retraining with recent data to improve accuracy
                  </p>
                </div>
                <div className="p-3 bg-green-500/5 border border-green-500/20 rounded-lg">
                  <p className="text-sm font-medium text-foreground">Feature Enhancement</p>
                  <p className="text-xs text-muted-foreground">Add macroeconomic indicators for better predictions</p>
                </div>
                <div className="p-3 bg-yellow-500/5 border border-yellow-500/20 rounded-lg">
                  <p className="text-sm font-medium text-foreground">Threshold Optimization</p>
                  <p className="text-xs text-muted-foreground">
                    Adjust decision thresholds for better precision-recall balance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
