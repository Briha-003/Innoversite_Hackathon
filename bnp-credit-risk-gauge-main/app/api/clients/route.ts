import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Fetch the main credit risk dataset
    const response = await fetch(
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/credit_risk_dataset_50_entities-QuwZ53EOpL0N1iTHa3CBuzIvMDciRR.csv",
    )
    const csvText = await response.text()

    // Parse CSV data
    const lines = csvText.trim().split("\n")
    const headers = lines[0].split(",").map((h) => h.replace(/"/g, ""))

    const clients = lines.slice(1).map((line) => {
      const values = line.split(",").map((v) => v.replace(/"/g, ""))
      const client: any = {}

      headers.forEach((header, index) => {
        client[header] = values[index] || ""
      })

      return client
    })

    return NextResponse.json(clients)
  } catch (error) {
    console.error("Failed to fetch clients:", error)
    return NextResponse.json({ error: "Failed to fetch clients" }, { status: 500 })
  }
}
