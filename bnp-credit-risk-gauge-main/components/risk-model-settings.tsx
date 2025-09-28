"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Brain, TrendingUp, AlertTriangle, Target, RefreshCw, Download } from "lucide-react"

export function RiskModelSettings() {
  const [modelSettings, setModelSettings] = useState({
    financialWeight: 30,
    industryWeight: 25,
    geographicWeight: 20,
    complianceWeight: 25,
    lowRiskThreshold: 40,
    mediumRiskThreshold: 70,
    autoRetraining: true,
    confidenceThreshold: 85,
    alertThreshold: 75,
  })

  const [modelMetrics] = useState({
    accuracy: 96.2,
    precision: 94.1,
    recall: 92.8,
    f1Score: 93.4,
    lastTrained: "2024-01-10T14:30:00Z",
    trainingDataSize: 15420,
    modelVersion: "v2.1.3",
  })

  const handleSliderChange = (key: string, value: number[]) => {
    setModelSettings((prev) => ({ ...prev, [key]: value[0] }))
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="space-y-6">
      {/* Model Performance */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Brain className="h-5 w-5 text-blue-500" />
              <div>
                <div className="text-lg font-bold text-foreground">{modelMetrics.accuracy}%</div>
                <p className="text-sm text-muted-foreground">Accuracy</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Target className="h-5 w-5 text-green-500" />
              <div>
                <div className="text-lg font-bold text-foreground">{modelMetrics.precision}%</div>
                <p className="text-sm text-muted-foreground">Precision</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-purple-500" />
              <div>
                <div className="text-lg font-bold text-foreground">{modelMetrics.recall}%</div>
                <p className="text-sm text-muted-foreground">Recall</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              <div>
                <div className="text-lg font-bold text-foreground">{modelMetrics.f1Score}%</div>
                <p className="text-sm text-muted-foreground">F1 Score</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Model Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Model Information</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Model
              </Button>
              <Button size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Retrain Model
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <Label className="text-sm text-muted-foreground">Model Version</Label>
              <p className="text-lg font-medium text-foreground">{modelMetrics.modelVersion}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Last Trained</Label>
              <p className="text-lg font-medium text-foreground">{formatDate(modelMetrics.lastTrained)}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Training Data Size</Label>
              <p className="text-lg font-medium text-foreground">
                {modelMetrics.trainingDataSize.toLocaleString()} records
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Factor Weights */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Risk Factor Weights</CardTitle>
          <p className="text-sm text-muted-foreground">Adjust the importance of different risk factors in the model</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Financial Stability</Label>
                <Badge variant="outline">{modelSettings.financialWeight}%</Badge>
              </div>
              <Slider
                value={[modelSettings.financialWeight]}
                onValueChange={(value) => handleSliderChange("financialWeight", value)}
                max={50}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Industry Risk</Label>
                <Badge variant="outline">{modelSettings.industryWeight}%</Badge>
              </div>
              <Slider
                value={[modelSettings.industryWeight]}
                onValueChange={(value) => handleSliderChange("industryWeight", value)}
                max={50}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Geographic Risk</Label>
                <Badge variant="outline">{modelSettings.geographicWeight}%</Badge>
              </div>
              <Slider
                value={[modelSettings.geographicWeight]}
                onValueChange={(value) => handleSliderChange("geographicWeight", value)}
                max={50}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Compliance Score</Label>
                <Badge variant="outline">{modelSettings.complianceWeight}%</Badge>
              </div>
              <Slider
                value={[modelSettings.complianceWeight]}
                onValueChange={(value) => handleSliderChange("complianceWeight", value)}
                max={50}
                step={1}
                className="w-full"
              />
            </div>
          </div>

          <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
            <p className="text-sm text-foreground">
              Total Weight:{" "}
              {modelSettings.financialWeight +
                modelSettings.industryWeight +
                modelSettings.geographicWeight +
                modelSettings.complianceWeight}
              %
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Weights should total 100% for optimal model performance
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Risk Thresholds */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Risk Thresholds</CardTitle>
          <p className="text-sm text-muted-foreground">Define the boundaries for risk level classification</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Low Risk Threshold</Label>
                <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                  ≤ {modelSettings.lowRiskThreshold}
                </Badge>
              </div>
              <Slider
                value={[modelSettings.lowRiskThreshold]}
                onValueChange={(value) => handleSliderChange("lowRiskThreshold", value)}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Medium Risk Threshold</Label>
                <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
                  {modelSettings.lowRiskThreshold + 1} - {modelSettings.mediumRiskThreshold}
                </Badge>
              </div>
              <Slider
                value={[modelSettings.mediumRiskThreshold]}
                onValueChange={(value) => handleSliderChange("mediumRiskThreshold", value)}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>High Risk Threshold</Label>
                <Badge className="bg-red-500/10 text-red-500 border-red-500/20">
                  {" >"} {modelSettings.mediumRiskThreshold}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Applications above the medium risk threshold are classified as high risk
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Model Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Model Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="confidenceThreshold">Confidence Threshold (%)</Label>
              <Input
                id="confidenceThreshold"
                type="number"
                value={modelSettings.confidenceThreshold}
                onChange={(e) =>
                  setModelSettings((prev) => ({
                    ...prev,
                    confidenceThreshold: Number.parseInt(e.target.value),
                  }))
                }
                min="0"
                max="100"
              />
              <p className="text-xs text-muted-foreground">Minimum confidence level required for automated decisions</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="alertThreshold">Alert Threshold (%)</Label>
              <Input
                id="alertThreshold"
                type="number"
                value={modelSettings.alertThreshold}
                onChange={(e) =>
                  setModelSettings((prev) => ({
                    ...prev,
                    alertThreshold: Number.parseInt(e.target.value),
                  }))
                }
                min="0"
                max="100"
              />
              <p className="text-xs text-muted-foreground">Risk score threshold for generating alerts</p>
            </div>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label>Automatic Retraining</Label>
              <p className="text-sm text-muted-foreground">
                Automatically retrain the model when new data is available
              </p>
            </div>
            <Switch
              checked={modelSettings.autoRetraining}
              onCheckedChange={(checked) =>
                setModelSettings((prev) => ({
                  ...prev,
                  autoRetraining: checked,
                }))
              }
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
