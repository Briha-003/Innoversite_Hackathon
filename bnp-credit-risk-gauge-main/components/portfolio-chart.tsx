"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"

const portfolioData = [
  { date: "Jan", riskScore: 65, volume: 180, applications: 120 },
  { date: "Feb", riskScore: 68, volume: 195, applications: 135 },
  { date: "Mar", riskScore: 71, volume: 210, applications: 148 },
  { date: "Apr", riskScore: 69, volume: 225, applications: 162 },
  { date: "May", riskScore: 73, volume: 240, applications: 175 },
  { date: "Jun", riskScore: 75, volume: 255, applications: 188 },
  { date: "Jul", riskScore: 73, volume: 245, applications: 195 },
]

export function PortfolioChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-medium">Portfolio Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={portfolioData}>
              <defs>
                <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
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
                dataKey="volume"
                stroke="#10b981"
                fillOpacity={1}
                fill="url(#volumeGradient)"
                name="Volume ($M)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
