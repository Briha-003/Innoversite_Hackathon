"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { RiskGaugeChart } from "./risk-gauge-chart"

interface WhatIfSimulatorProps {
  currentScore: number
}

export function WhatIfSimulator({ currentScore }: WhatIfSimulatorProps) {
  const [scenarios, setScenarios] = useState({
    financialStability: 75,
    industryRisk: 60,
    geographicRisk: 45,
    regulatoryCompliance: 85,
  })

  const [simulatedScore, setSimulatedScore] = useState(currentScore)

  const calculateSimulatedScore = () => {
    // Simple weighted calculation for demonstration
    const weights = {
      financialStability: 0.3,
      industryRisk: 0.25,
      geographicRisk: 0.2,
      regulatoryCompliance: 0.25,
    }

    const newScore = Math.round(
      scenarios.financialStability * weights.financialStability +
        scenarios.industryRisk * weights.industryRisk +
        scenarios.geographicRisk * weights.geographicRisk +
        scenarios.regulatoryCompliance * weights.regulatoryCompliance,
    )

    setSimulatedScore(newScore)
  }

  const resetScenarios = () => {
    setScenarios({
      financialStability: 75,
      industryRisk: 60,
      geographicRisk: 45,
      regulatoryCompliance: 85,
    })
    setSimulatedScore(currentScore)
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Scenario Parameters</CardTitle>
          <p className="text-sm text-muted-foreground">
            Adjust the parameters below to see how they impact the risk score
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Financial Stability: {scenarios.financialStability}</Label>
            <Slider
              value={[scenarios.financialStability]}
              onValueChange={(value) => setScenarios((prev) => ({ ...prev, financialStability: value[0] }))}
              max={100}
              step={1}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <Label>Industry Risk: {scenarios.industryRisk}</Label>
            <Slider
              value={[scenarios.industryRisk]}
              onValueChange={(value) => setScenarios((prev) => ({ ...prev, industryRisk: value[0] }))}
              max={100}
              step={1}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <Label>Geographic Risk: {scenarios.geographicRisk}</Label>
            <Slider
              value={[scenarios.geographicRisk]}
              onValueChange={(value) => setScenarios((prev) => ({ ...prev, geographicRisk: value[0] }))}
              max={100}
              step={1}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <Label>Regulatory Compliance: {scenarios.regulatoryCompliance}</Label>
            <Slider
              value={[scenarios.regulatoryCompliance]}
              onValueChange={(value) => setScenarios((prev) => ({ ...prev, regulatoryCompliance: value[0] }))}
              max={100}
              step={1}
              className="w-full"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={calculateSimulatedScore} className="flex-1">
              Calculate Impact
            </Button>
            <Button onClick={resetScenarios} variant="outline">
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Simulated Risk Score</CardTitle>
          <p className="text-sm text-muted-foreground">Current vs. simulated risk assessment</p>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center mb-6">
            <RiskGaugeChart score={simulatedScore} size={200} />
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Current Score</p>
              <p className="text-2xl font-bold text-foreground">{currentScore}</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Simulated Score</p>
              <p className="text-2xl font-bold text-foreground">{simulatedScore}</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
            <p className="text-sm font-medium text-foreground mb-2">Impact Analysis</p>
            <p className="text-sm text-muted-foreground">
              {simulatedScore > currentScore
                ? `Risk score increased by ${simulatedScore - currentScore} points. Consider reviewing the factors contributing to higher risk.`
                : simulatedScore < currentScore
                  ? `Risk score decreased by ${currentScore - simulatedScore} points. This represents an improvement in risk profile.`
                  : "No change in risk score with current parameters."}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
