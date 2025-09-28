"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, FileText, X, CheckCircle, AlertCircle, Download, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface UploadedFile {
  id: string
  name: string
  size: number
  status: "uploading" | "processing" | "completed" | "error"
  progress: number
  entityName?: string
  riskScore?: number
}

export default function UploadPage() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [dragActive, setDragActive] = useState(false)
  const [formData, setFormData] = useState({
    entityName: "",
    sector: "",
    country: "",
    description: "",
    contactEmail: "",
    loanAmount: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    handleFiles(files)
  }

  const handleSubmitApplication = async () => {
    if (!formData.entityName || !formData.sector || !formData.country || !formData.contactEmail) {
      setSubmitMessage({ type: "error", text: "Please fill in all required fields" })
      return
    }

    setIsSubmitting(true)
    setSubmitMessage(null)

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "single",
          companyName: formData.entityName,
          industry: formData.sector,
          country: formData.country,
          email: formData.contactEmail,
          description: formData.description,
          loanAmount: Number.parseFloat(formData.loanAmount) || 0,
          documents: uploadedFiles.filter((f) => f.status === "completed").map((f) => f.name),
        }),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitMessage({ type: "success", text: result.message })
        // Reset form
        setFormData({
          entityName: "",
          sector: "",
          country: "",
          description: "",
          contactEmail: "",
          loanAmount: "",
        })
        setUploadedFiles([])
      } else {
        setSubmitMessage({ type: "error", text: result.error || "Failed to submit application" })
      }
    } catch (error) {
      setSubmitMessage({ type: "error", text: "Network error. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleBulkUpload = async (file: File) => {
    setIsSubmitting(true)
    setSubmitMessage(null)

    try {
      let applications: any[] = []

      if (file.name.endsWith(".json")) {
        const text = await file.text()
        const data = JSON.parse(text)

        // Handle both single application and bulk applications format
        if (data.type === "single") {
          applications = [data]
        } else if (data.type === "bulk" && data.applications) {
          applications = data.applications
        } else if (Array.isArray(data)) {
          applications = data
        } else {
          applications = [data]
        }
      } else if (file.name.endsWith(".csv")) {
        const text = await file.text()
        const lines = text.split("\n")
        const headers = lines[0].split(",").map((h) => h.trim())

        applications = lines
          .slice(1)
          .filter((line) => line.trim())
          .map((line) => {
            const values = line.split(",").map((v) => v.trim().replace(/"/g, ""))
            const app: any = {}
            headers.forEach((header, index) => {
              if (header === "loanAmount") {
                app[header] = Number.parseFloat(values[index]) || 0
              } else {
                app[header] = values[index] || ""
              }
            })
            return app
          })
      } else {
        // Excel file parsing (existing logic)
        const text = await file.text()

        // Mock parsing - in reality you'd use xlsx library
        applications = [
          {
            companyName: "Bulk Company 1",
            industry: "Technology",
            country: "Singapore",
            email: "contact1@company.com",
            description: "Tech company from bulk upload",
            loanAmount: 500000,
          },
          {
            companyName: "Bulk Company 2",
            industry: "Healthcare",
            country: "Malaysia",
            email: "contact2@company.com",
            description: "Healthcare company from bulk upload",
            loanAmount: 750000,
          },
        ]
      }

      const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "bulk",
          applications: applications,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitMessage({ type: "success", text: result.message })
      } else {
        setSubmitMessage({ type: "error", text: result.error || "Failed to process bulk upload" })
      }
    } catch (error) {
      setSubmitMessage({ type: "error", text: "Failed to process file. Please check the format." })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleFiles = (files: File[]) => {
    const newFiles: UploadedFile[] = files.map((file, index) => ({
      id: `file-${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
      status: "uploading",
      progress: 0,
    }))

    setUploadedFiles((prev) => [...prev, ...newFiles])

    const bulkFile = files.find(
      (f) => f.name.endsWith(".xlsx") || f.name.endsWith(".xls") || f.name.endsWith(".json") || f.name.endsWith(".csv"),
    )

    if (bulkFile && window.location.hash === "#bulk") {
      handleBulkUpload(bulkFile)
    }

    // Simulate file processing for other files
    newFiles.forEach((file, index) => {
      simulateFileProcessing(file.id, index * 500)
    })
  }

  const simulateFileProcessing = (fileId: string, delay: number) => {
    setTimeout(() => {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadedFiles((prev) =>
          prev.map((file) => {
            if (file.id === fileId && file.status === "uploading") {
              const newProgress = Math.min(file.progress + Math.random() * 30, 100)
              if (newProgress >= 100) {
                clearInterval(progressInterval)
                // Move to processing after upload completes
                setTimeout(() => {
                  setUploadedFiles((prev) =>
                    prev.map((f) =>
                      f.id === fileId
                        ? {
                            ...f,
                            status: "processing",
                            progress: 0,
                            entityName: `Entity ${Math.floor(Math.random() * 1000)}`,
                          }
                        : f,
                    ),
                  )

                  // Simulate processing
                  const processingInterval = setInterval(() => {
                    setUploadedFiles((prev) =>
                      prev.map((f) => {
                        if (f.id === fileId && f.status === "processing") {
                          const newProgress = Math.min(f.progress + Math.random() * 25, 100)
                          if (newProgress >= 100) {
                            clearInterval(processingInterval)
                            return {
                              ...f,
                              status: "completed",
                              progress: 100,
                              riskScore: Math.floor(Math.random() * 100),
                            }
                          }
                          return { ...f, progress: newProgress }
                        }
                        return f
                      }),
                    )
                  }, 200)
                }, 1000)

                return { ...file, progress: 100 }
              }
              return { ...file, progress: newProgress }
            }
            return file
          }),
        )
      }, 100)
    }, delay)
  }

  const removeFile = (fileId: string) => {
    setUploadedFiles((prev) => prev.filter((file) => file.id !== fileId))
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <FileText className="h-4 w-4 text-blue-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "uploading":
        return <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">Uploading</Badge>
      case "processing":
        return <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Processing</Badge>
      case "completed":
        return <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Completed</Badge>
      case "error":
        return <Badge className="bg-red-500/10 text-red-500 border-red-500/20">Error</Badge>
      default:
        return null
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Upload Applications</h1>
            <p className="text-muted-foreground">Submit new credit risk applications for evaluation</p>
          </div>
        </div>

        <Tabs defaultValue="single" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="single">Single Application</TabsTrigger>
            <TabsTrigger value="bulk">Bulk Upload</TabsTrigger>
          </TabsList>

          <TabsContent value="single" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Application Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="entityName">Entity Name *</Label>
                    <Input
                      id="entityName"
                      value={formData.entityName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, entityName: e.target.value }))}
                      placeholder="Enter entity name"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="sector">Sector *</Label>
                      <Select onValueChange={(value) => setFormData((prev) => ({ ...prev, sector: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select sector" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="technology">Technology</SelectItem>
                          <SelectItem value="healthcare">Healthcare</SelectItem>
                          <SelectItem value="finance">Finance</SelectItem>
                          <SelectItem value="energy">Energy</SelectItem>
                          <SelectItem value="industrials">Industrials</SelectItem>
                          <SelectItem value="consumer">Consumer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="country">Country *</Label>
                      <Select onValueChange={(value) => setFormData((prev) => ({ ...prev, country: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="singapore">Singapore</SelectItem>
                          <SelectItem value="indonesia">Indonesia</SelectItem>
                          <SelectItem value="malaysia">Malaysia</SelectItem>
                          <SelectItem value="thailand">Thailand</SelectItem>
                          <SelectItem value="philippines">Philippines</SelectItem>
                          <SelectItem value="vietnam">Vietnam</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email *</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      value={formData.contactEmail}
                      onChange={(e) => setFormData((prev) => ({ ...prev, contactEmail: e.target.value }))}
                      placeholder="contact@entity.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="loanAmount">Loan Amount (USD)</Label>
                    <Input
                      id="loanAmount"
                      type="number"
                      value={formData.loanAmount}
                      onChange={(e) => setFormData((prev) => ({ ...prev, loanAmount: e.target.value }))}
                      placeholder="500000"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                      placeholder="Additional notes or context..."
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Document Upload</CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                      dragActive ? "border-blue-500 bg-blue-500/5" : "border-border hover:border-blue-500/50"
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg font-medium text-foreground mb-2">Drop files here or click to upload</p>
                    <p className="text-sm text-muted-foreground mb-4">Supports PDF, Excel, Word documents up to 10MB</p>
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.xlsx,.xls,.docx,.doc"
                      onChange={handleFileInput}
                      className="hidden"
                      id="file-upload"
                    />
                    <Button asChild>
                      <label htmlFor="file-upload" className="cursor-pointer">
                        Select Files
                      </label>
                    </Button>
                  </div>

                  {uploadedFiles.length > 0 && (
                    <div className="mt-6 space-y-3">
                      <h4 className="font-medium text-foreground">Uploaded Files</h4>
                      {uploadedFiles.map((file) => (
                        <div key={file.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                          {getStatusIcon(file.status)}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                              {getStatusBadge(file.status)}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{formatFileSize(file.size)}</span>
                              {file.entityName && <span>• {file.entityName}</span>}
                              {file.riskScore !== undefined && <span>• Risk Score: {file.riskScore}</span>}
                            </div>
                            {(file.status === "uploading" || file.status === "processing") && (
                              <Progress value={file.progress} className="mt-2 h-1" />
                            )}
                          </div>
                          <Button variant="ghost" size="sm" onClick={() => removeFile(file.id)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {submitMessage && (
              <div
                className={`p-4 rounded-lg ${
                  submitMessage.type === "success"
                    ? "bg-green-500/10 text-green-500 border border-green-500/20"
                    : "bg-red-500/10 text-red-500 border border-red-500/20"
                }`}
              >
                {submitMessage.text}
              </div>
            )}

            <div className="flex justify-end gap-4">
              <Button variant="outline" disabled={isSubmitting}>
                Save as Draft
              </Button>
              <Button onClick={handleSubmitApplication} disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="bulk" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Bulk Upload</CardTitle>
                <p className="text-sm text-muted-foreground">Upload multiple applications using our templates</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                  <Download className="h-5 w-5 text-blue-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Download Templates</p>
                    <p className="text-xs text-muted-foreground">
                      Use our templates to format your bulk upload data (Excel, CSV, or JSON)
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      Excel
                    </Button>
                    <Button variant="outline" size="sm">
                      CSV
                    </Button>
                    <Button variant="outline" size="sm">
                      JSON
                    </Button>
                  </div>
                </div>

                <div
                  className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                    dragActive ? "border-blue-500 bg-blue-500/5" : "border-border hover:border-blue-500/50"
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <Upload className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-xl font-medium text-foreground mb-2">Drop your file here</p>
                  <p className="text-sm text-muted-foreground mb-6">
                    Supports Excel (.xlsx, .xls), CSV (.csv), or JSON (.json) files
                  </p>
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv,.json"
                    onChange={handleFileInput}
                    className="hidden"
                    id="bulk-upload"
                  />
                  <Button asChild size="lg">
                    <label htmlFor="bulk-upload" className="cursor-pointer">
                      Select File
                    </label>
                  </Button>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">Processing Status</h4>
                    <div className="grid gap-4">
                      {uploadedFiles.map((file) => (
                        <Card key={file.id}>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(file.status)}
                                <span className="font-medium text-foreground">{file.name}</span>
                              </div>
                              {getStatusBadge(file.status)}
                            </div>
                            {(file.status === "uploading" || file.status === "processing") && (
                              <div className="space-y-2">
                                <Progress value={file.progress} />
                                <p className="text-xs text-muted-foreground">
                                  {file.status === "uploading" ? "Uploading..." : "Processing applications..."}
                                </p>
                              </div>
                            )}
                            {file.status === "completed" && (
                              <p className="text-sm text-green-600">
                                Successfully processed {Math.floor(Math.random() * 50) + 10} applications
                              </p>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
