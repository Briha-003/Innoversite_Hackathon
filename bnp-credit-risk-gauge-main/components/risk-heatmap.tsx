"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const heatmapData = [
  { sector: "Technology", country: "Singapore", risk: 45, volume: 78.5 },
  { sector: "Technology", country: "Indonesia", risk: 52, volume: 65.2 },
  { sector: "Technology", country: "Malaysia", risk: 48, volume: 42.1 },
  { sector: "Technology", country: "Thailand", risk: 55, volume: 38.7 },
  { sector: "Healthcare", country: "Singapore", risk: 38, volume: 45.3 },
  { sector: "Healthcare", country: "Indonesia", risk: 62, volume: 32.1 },
  { sector: "Healthcare", country: "Malaysia", risk: 58, volume: 28.4 },
  { sector: "Healthcare", country: "Thailand", risk: 65, volume: 22.7 },
  { sector: "Finance", country: "Singapore", risk: 68, volume: 89.2 },
  { sector: "Finance", country: "Indonesia", risk: 75, volume: 56.8 },
  { sector: "Finance", country: "Malaysia", risk: 72, volume: 34.5 },
  { sector: "Finance", country: "Thailand", risk: 78, volume: 28.9 },
  { sector: "Energy", country: "Singapore", risk: 72, volume: 34.7 },
  { sector: "Energy", country: "Indonesia", risk: 82, volume: 67.3 },
  { sector: "Energy", country: "Malaysia", risk: 75, volume: 23.8 },
  { sector: "Energy", country: "Thailand", risk: 79, volume: 19.2 },
]

const sectors = ["Technology", "Healthcare", "Finance", "Energy"]
const countries = ["Singapore", "Indonesia", "Malaysia", "Thailand"]

export function RiskHeatmap() {
  const getRiskColor = (risk: number) => {
    if (risk <= 50) return "bg-green-500"
    if (risk <= 70) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getRiskIntensity = (risk: number) => {
    if (risk <= 40) return "opacity-30"
    if (risk <= 50) return "opacity-50"
    if (risk <= 60) return "opacity-70"
    if (risk <= 70) return "opacity-85"
    return "opacity-100"
  }

  const getRiskData = (sector: string, country: string) => {
    return heatmapData.find((d) => d.sector === sector && d.country === country)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Risk Heatmap</CardTitle>
        <p className="text-sm text-muted-foreground">Risk distribution across sectors and countries</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-xs">
            <span className="text-muted-foreground">Risk Level:</span>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-green-500 rounded"></div>
              <span>Low (&lt;=50)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-yellow-500 rounded"></div>
              <span>Medium (51-70)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-red-500 rounded"></div>
              <span>High (&gt;70)</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left p-2 text-sm font-medium text-muted-foreground">Sector</th>
                  {countries.map((country) => (
                    <th key={country} className="text-center p-2 text-sm font-medium text-muted-foreground">
                      {country}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sectors.map((sector) => (
                  <tr key={sector}>
                    <td className="p-2 text-sm font-medium text-foreground">{sector}</td>
                    {countries.map((country) => {
                      const data = getRiskData(sector, country)
                      return (
                        <td key={country} className="p-2 text-center">
                          {data && (
                            <div className="relative">
                              <div
                                className={`
                                  h-12 w-full rounded-lg flex items-center justify-center
                                  ${getRiskColor(data.risk)} ${getRiskIntensity(data.risk)}
                                `}
                              >
                                <span className="text-white font-bold text-sm">{data.risk}</span>
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">${data.volume}M</div>
                            </div>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
