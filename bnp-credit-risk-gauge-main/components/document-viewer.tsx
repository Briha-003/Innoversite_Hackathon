"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Eye, Upload } from "lucide-react"

interface Document {
  id: string
  name: string
  type: string
  uploadedAt: string
  size: number
}

interface DocumentViewerProps {
  documents: Document[]
}

export function DocumentViewer({ documents }: DocumentViewerProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const getFileIcon = (type: string) => {
    return <FileText className="h-5 w-5 text-blue-500" />
  }

  const getFileTypeBadge = (type: string) => {
    const colors = {
      PDF: "bg-red-500/10 text-red-500 border-red-500/20",
      Word: "bg-blue-500/10 text-blue-500 border-blue-500/20",
      Excel: "bg-green-500/10 text-green-500 border-green-500/20",
    }
    return colors[type as keyof typeof colors] || "bg-gray-500/10 text-gray-500 border-gray-500/20"
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Application Documents</CardTitle>
          <Button size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Upload Document
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-3">
                  {getFileIcon(doc.type)}
                  <div>
                    <p className="font-medium text-foreground">{doc.name}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>Uploaded {formatDate(doc.uploadedAt)}</span>
                      <span>•</span>
                      <span>{doc.size} MB</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={getFileTypeBadge(doc.type)}>{doc.type}</Badge>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Document Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-500/5 border border-green-500/20 rounded-lg">
              <div className="text-2xl font-bold text-green-500 mb-2">3</div>
              <div className="text-sm text-muted-foreground">Documents Verified</div>
            </div>
            <div className="text-center p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-lg">
              <div className="text-2xl font-bold text-yellow-500 mb-2">0</div>
              <div className="text-sm text-muted-foreground">Pending Review</div>
            </div>
            <div className="text-center p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
              <div className="text-2xl font-bold text-blue-500 mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Completeness</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
