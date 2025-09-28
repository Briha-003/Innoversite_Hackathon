"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"

interface RiskTrendChartProps {
  timeRange: string
}

const generateData = (timeRange: string) => {
  const dataPoints = timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : timeRange === "90d" ? 90 : 365
  const data = []

  for (let i = 0; i < dataPoints; i++) {
    const date = new Date()
    date.setDate(date.getDate() - (dataPoints - i - 1))

    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      riskScore: 65 + Math.random() * 20 + Math.sin(i / 10) * 5,
      applications: 40 + Math.random() * 30,
      approvalRate: 70 + Math.random() * 15,
    })
  }

  return data
}

export function RiskTrendChart({ timeRange }: RiskTrendChartProps) {
  const data = generateData(timeRange)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Risk Score Trends</CardTitle>
        <p className="text-sm text-muted-foreground">Average risk score and application volume over time</p>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="approvalGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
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
              <Area
                type="monotone"
                dataKey="riskScore"
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#riskGradient)"
                name="Risk Score"
              />
              <Area
                type="monotone"
                dataKey="approvalRate"
                stroke="#10b981"
                fillOpacity={1}
                fill="url(#approvalGradient)"
                name="Approval Rate (%)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
