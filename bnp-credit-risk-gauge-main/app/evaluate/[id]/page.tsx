"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ClientDetailView } from "@/components/client-detail-view"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import type { CreditRiskData } from "@/types/credit-risk"

export default function EvaluatePage() {
  const params = useParams()
  const router = useRouter()
  const [application, setApplication] = useState<CreditRiskData | null>(null)
  const [evaluation, setEvaluation] = useState<any>(null)
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [loading, setLoading] = useState(true)
  const [isNewApplication, setIsNewApplication] = useState(false) // Added state to track if this is a new application

  useEffect(() => {
    if (params.id) {
      fetchApplication(params.id as string)
    }
  }, [params.id])

  const fetchApplication = async (applicationId: string) => {
    try {
      const response = await fetch(`/api/applications/${applicationId}`)
      const data = await response.json()

      if (data.application) {
        const creditRiskData: CreditRiskData = {
          entity_id: data.application.id,
          company_name: data.application.companyName,
          industry: data.application.industry,
          country: data.application.country,
          email: data.application.email,
          description: data.application.description,
          loan_amount: data.application.loanAmount,
          submitted_at: data.application.submittedAt,
          status: data.application.status,
          risk_score: data.application.riskScore,
          documents: data.application.documents,
        }
        setApplication(creditRiskData)

        const submissionDate = new Date(data.application.submittedAt)
        const now = new Date()
        const daysDifference = (now.getTime() - submissionDate.getTime()) / (1000 * 3600 * 24)

        // Consider it a new application if it's less than 30 days old and not from pre-existing clients
        setIsNewApplication(daysDifference <= 30 && data.application.status !== "approved")

        // Auto-evaluate if not already evaluated
        if (!data.application.riskScore) {
          handleEvaluate(creditRiskData)
        }
      }
    } catch (error) {
      console.error("Failed to fetch application:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleEvaluate = async (client: CreditRiskData) => {
    setIsEvaluating(true)
    try {
      const response = await fetch("/api/evaluate-risk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(client),
      })
      const result = await response.json()
      setEvaluation(result)
    } catch (error) {
      console.error("Evaluation failed:", error)
    } finally {
      setIsEvaluating(false)
    }
  }

  const handleBack = () => {
    router.back()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading application...</p>
        </div>
      </div>
    )
  }

  if (!application) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Application not found</p>
          <Button onClick={handleBack} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        <ClientDetailView
          client={application}
          evaluation={evaluation}
          onBack={handleBack}
          isEvaluating={isEvaluating}
          isNewApplication={isNewApplication} // Pass the isNewApplication prop
        />
      </div>
    </div>
  )
}
