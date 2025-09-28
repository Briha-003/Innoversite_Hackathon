"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Clock, CheckCircle, XCircle, AlertTriangle } from "lucide-react"

interface PerformanceMetricsProps {
  timeRange: string
}

const performanceData = [
  { date: "Week 1", processingTime: 2.8, approvalRate: 71.2, accuracy: 94.5 },
  { date: "Week 2", processingTime: 2.6, approvalRate: 72.8, accuracy: 95.1 },
  { date: "Week 3", processingTime: 2.4, approvalRate: 73.5, accuracy: 95.8 },
  { date: "Week 4", processingTime: 2.2, approvalRate: 74.1, accuracy: 96.2 },
]

const kpiMetrics = [
  {
    title: "Average Processing Time",
    value: "2.2h",
    target: "2.0h",
    progress: 90,
    trend: "improving",
    icon: Clock,
  },
  {
    title: "Approval Accuracy",
    value: "96.2%",
    target: "95.0%",
    progress: 96,
    trend: "exceeding",
    icon: CheckCircle,
  },
  {
    title: "False Positive Rate",
    value: "3.8%",
    target: "5.0%",
    progress: 76,
    trend: "good",
    icon: XCircle,
  },
  {
    title: "Model Confidence",
    value: "94.7%",
    target: "90.0%",
    progress: 95,
    trend: "exceeding",
    icon: AlertTriangle,
  },
]

export function PerformanceMetrics({ timeRange }: PerformanceMetricsProps) {
  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "exceeding":
        return "text-green-500"
      case "improving":
        return "text-blue-500"
      case "good":
        return "text-green-500"
      default:
        return "text-yellow-500"
    }
  }

  const getTrendBadge = (trend: string) => {
    switch (trend) {
      case "exceeding":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "improving":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "good":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      default:
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiMetrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <metric.icon className={`h-5 w-5 ${getTrendColor(metric.trend)}`} />
                <Badge className={getTrendBadge(metric.trend)}>{metric.trend}</Badge>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">{metric.title}</p>
                <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Target: {metric.target}</span>
                  <span className={getTrendColor(metric.trend)}>{metric.progress}%</span>
                </div>
                <Progress value={metric.progress} className="h-2" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Performance Trends</CardTitle>
          <p className="text-sm text-muted-foreground">Key performance indicators over time</p>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="processingTime"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Processing Time (h)"
                />
                <Line
                  type="monotone"
                  dataKey="approvalRate"
                  stroke="#10b981"
                  strokeWidth={2}
                  name="Approval Rate (%)"
                />
                <Line type="monotone" dataKey="accuracy" stroke="#f59e0b" strokeWidth={2} name="Accuracy (%)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Processing Efficiency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Applications Processed</span>
                <span className="text-lg font-bold text-foreground">1,247</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Average Time per Application</span>
                <span className="text-lg font-bold text-foreground">2.2h</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Fastest Processing Time</span>
                <span className="text-lg font-bold text-green-500">0.8h</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">SLA Compliance</span>
                <span className="text-lg font-bold text-green-500">98.5%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quality Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Model Accuracy</span>
                <span className="text-lg font-bold text-foreground">96.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">False Positives</span>
                <span className="text-lg font-bold text-yellow-500">3.8%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">False Negatives</span>
                <span className="text-lg font-bold text-red-500">1.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Manual Review Rate</span>
                <span className="text-lg font-bold text-blue-500">12.3%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
