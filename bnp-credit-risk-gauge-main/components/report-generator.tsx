"use client"

import { useState } from "react"
import { FileText, Settings, BarChart3, PieChart, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { DatePickerWithRange } from "@/components/ui/date-range-picker"
import { Progress } from "@/components/ui/progress"

export function ReportGenerator() {
  const [reportConfig, setReportConfig] = useState({
    title: "",
    description: "",
    type: "",
    format: "pdf",
    dateRange: undefined,
    includeCharts: true,
    includeTables: true,
    includeAnalysis: true,
    sections: [],
    recipients: "",
    schedule: "once",
  })

  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)

  const reportTypes = [
    {
      id: "risk-assessment",
      title: "Risk Assessment Report",
      description: "Comprehensive risk analysis and scoring",
      icon: TrendingUp,
    },
    {
      id: "portfolio-overview",
      title: "Portfolio Overview",
      description: "Complete portfolio performance and metrics",
      icon: PieChart,
    },
    {
      id: "compliance-audit",
      title: "Compliance Audit",
      description: "Regulatory compliance status and findings",
      icon: FileText,
    },
    {
      id: "performance-metrics",
      title: "Performance Metrics",
      description: "System and processing performance analysis",
      icon: BarChart3,
    },
  ]

  const availableSections = [
    { id: "executive-summary", label: "Executive Summary" },
    { id: "risk-metrics", label: "Risk Metrics" },
    { id: "portfolio-analysis", label: "Portfolio Analysis" },
    { id: "compliance-status", label: "Compliance Status" },
    { id: "performance-data", label: "Performance Data" },
    { id: "recommendations", label: "Recommendations" },
    { id: "appendices", label: "Appendices" },
  ]

  const handleSectionChange = (sectionId: string, checked: boolean) => {
    setReportConfig((prev) => ({
      ...prev,
      sections: checked ? [...prev.sections, sectionId] : prev.sections.filter((id) => id !== sectionId),
    }))
  }

  const generateReport = async () => {
    setIsGenerating(true)
    setProgress(0)

    // Simulate report generation progress
    const intervals = [10, 25, 45, 65, 80, 95, 100]
    for (let i = 0; i < intervals.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 500))
      setProgress(intervals[i])
    }

    setIsGenerating(false)
    setProgress(0)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Custom Report Generator</CardTitle>
          <CardDescription>Create custom reports with specific data and formatting options</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="report-title">Report Title</Label>
              <Input
                id="report-title"
                placeholder="Enter report title"
                value={reportConfig.title}
                onChange={(e) => setReportConfig((prev) => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="report-type">Report Type</Label>
              <Select
                value={reportConfig.type}
                onValueChange={(value) => setReportConfig((prev) => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent>
                  {reportTypes.map((type) => (
                    <SelectItem key={type.id} value={type.id}>
                      {type.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="report-description">Description</Label>
            <Textarea
              id="report-description"
              placeholder="Enter report description"
              value={reportConfig.description}
              onChange={(e) => setReportConfig((prev) => ({ ...prev, description: e.target.value }))}
            />
          </div>

          {/* Date Range */}
          <div className="space-y-2">
            <Label>Date Range</Label>
            <DatePickerWithRange
              date={reportConfig.dateRange}
              onDateChange={(date) => setReportConfig((prev) => ({ ...prev, dateRange: date }))}
            />
          </div>

          {/* Format and Options */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="report-format">Output Format</Label>
              <Select
                value={reportConfig.format}
                onValueChange={(value) => setReportConfig((prev) => ({ ...prev, format: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="excel">Excel</SelectItem>
                  <SelectItem value="csv">CSV</SelectItem>
                  <SelectItem value="html">HTML</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="schedule">Schedule</Label>
              <Select
                value={reportConfig.schedule}
                onValueChange={(value) => setReportConfig((prev) => ({ ...prev, schedule: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="once">Generate Once</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Content Options */}
          <div className="space-y-4">
            <Label>Content Options</Label>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-charts"
                  checked={reportConfig.includeCharts}
                  onCheckedChange={(checked) => setReportConfig((prev) => ({ ...prev, includeCharts: checked }))}
                />
                <Label htmlFor="include-charts">Include Charts</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-tables"
                  checked={reportConfig.includeTables}
                  onCheckedChange={(checked) => setReportConfig((prev) => ({ ...prev, includeTables: checked }))}
                />
                <Label htmlFor="include-tables">Include Tables</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-analysis"
                  checked={reportConfig.includeAnalysis}
                  onCheckedChange={(checked) => setReportConfig((prev) => ({ ...prev, includeAnalysis: checked }))}
                />
                <Label htmlFor="include-analysis">Include Analysis</Label>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-4">
            <Label>Report Sections</Label>
            <div className="grid grid-cols-2 gap-2">
              {availableSections.map((section) => (
                <div key={section.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={section.id}
                    checked={reportConfig.sections.includes(section.id)}
                    onCheckedChange={(checked) => handleSectionChange(section.id, checked)}
                  />
                  <Label htmlFor={section.id}>{section.label}</Label>
                </div>
              ))}
            </div>
          </div>

          {/* Recipients */}
          <div className="space-y-2">
            <Label htmlFor="recipients">Email Recipients (optional)</Label>
            <Input
              id="recipients"
              placeholder="Enter email addresses separated by commas"
              value={reportConfig.recipients}
              onChange={(e) => setReportConfig((prev) => ({ ...prev, recipients: e.target.value }))}
            />
          </div>

          {/* Generation Progress */}
          {isGenerating && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generating Report...</Label>
                <span className="text-sm text-muted-foreground">{progress}%</span>
              </div>
              <Progress value={progress} />
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end space-x-2">
            <Button variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              Save Template
            </Button>
            <Button onClick={generateReport} disabled={isGenerating}>
              {isGenerating ? (
                <>Generating...</>
              ) : (
                <>
                  <FileText className="mr-2 h-4 w-4" />
                  Generate Report
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
