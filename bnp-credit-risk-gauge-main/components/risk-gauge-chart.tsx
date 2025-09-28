"use client"

interface RiskGaugeChartProps {
  score: number
  size?: number
}

export function RiskGaugeChart({ score, size = 200 }: RiskGaugeChartProps) {
  const radius = (size - 40) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (score / 100) * circumference

  const getRiskColor = (score: number) => {
    if (score <= 40) return "#10b981" // green
    if (score <= 70) return "#f59e0b" // yellow
    return "#ef4444" // red
  }

  const getRiskLevel = (score: number) => {
    if (score <= 40) return "Low Risk"
    if (score <= 70) return "Medium Risk"
    return "High Risk"
  }

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="#374151" strokeWidth="8" fill="transparent" />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={getRiskColor(score)}
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-3xl font-bold text-foreground">{score}</div>
        <div className="text-sm text-muted-foreground text-center">{getRiskLevel(score)}</div>
      </div>
    </div>
  )
}
