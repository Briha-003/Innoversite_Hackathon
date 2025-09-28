import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const clientData = await request.json()

    // Convert string values to numbers and apply encoding
    const processedData = {
      ebitda_margin_pct: Number.parseFloat(clientData.ebitda_margin_pct),
      ebit_margin_pct: Number.parseFloat(clientData.ebit_margin_pct),
      debt_to_equity: Number.parseFloat(clientData.debt_to_equity),
      interest_coverage: Number.parseFloat(clientData.interest_coverage),
      dscr: Number.parseFloat(clientData.dscr),
      current_ratio: Number.parseFloat(clientData.current_ratio),
      quick_ratio: Number.parseFloat(clientData.quick_ratio),
      revenue_usd_m: Number.parseFloat(clientData.revenue_usd_m),
      revenue_cagr_3y_pct: Number.parseFloat(clientData.revenue_cagr_3y_pct),
      years_in_operation: Number.parseFloat(clientData.years_in_operation),
      governance_score_0_100: Number.parseFloat(clientData.governance_score_0_100),
      auditor_tier_code: clientData.auditor_tier === "Big4" ? 1 : 0,
      financials_audited_code: clientData.financials_audited === "Yes" ? 1 : 0,
      esg_controversies_3y: Number.parseFloat(clientData.esg_controversies_3y),
      country_risk_0_100: Number.parseFloat(clientData.country_risk_0_100),
      industry_cyclicality_code:
        clientData.industry_cyclicality === "Low" ? 0 : clientData.industry_cyclicality === "Medium" ? 1 : 2,
      fx_revenue_pct: Number.parseFloat(clientData.fx_revenue_pct),
      hedging_policy_code: clientData.hedging_policy === "None" ? 0 : clientData.hedging_policy === "Partial" ? 1 : 2,
      collateral_coverage_pct: Number.parseFloat(clientData.collateral_coverage_pct),
      covenant_quality_code:
        clientData.covenant_quality === "Weak" ? 0 : clientData.covenant_quality === "Standard" ? 1 : 2,
      payment_incidents_12m: Number.parseFloat(clientData.payment_incidents_12m),
      legal_disputes_open: Number.parseFloat(clientData.legal_disputes_open),
      sanctions_exposure_code:
        clientData.sanctions_exposure === "None" ? 0 : clientData.sanctions_exposure === "Indirect" ? 1 : 2,
    }

    // Apply credit risk evaluation rules
    const factors = [
      {
        factor: "ebitda_margin_pct",
        evaluation:
          processedData.ebitda_margin_pct >= 20 ? "Low" : processedData.ebitda_margin_pct >= 10 ? "Medium" : "High",
      },
      {
        factor: "ebit_margin_pct",
        evaluation:
          processedData.ebit_margin_pct >= 12 ? "Low" : processedData.ebit_margin_pct >= 6 ? "Medium" : "High",
      },
      {
        factor: "debt_to_equity",
        evaluation:
          processedData.debt_to_equity < 1.0 ? "Low" : processedData.debt_to_equity <= 2.5 ? "Medium" : "High",
      },
      {
        factor: "interest_coverage",
        evaluation:
          processedData.interest_coverage > 6.0 ? "Low" : processedData.interest_coverage >= 2.0 ? "Medium" : "High",
      },
      {
        factor: "dscr",
        evaluation: processedData.dscr > 1.5 ? "Low" : processedData.dscr >= 1.0 ? "Medium" : "High",
      },
      {
        factor: "current_ratio",
        evaluation: processedData.current_ratio >= 1.5 ? "Low" : processedData.current_ratio >= 1.0 ? "Medium" : "High",
      },
      {
        factor: "quick_ratio",
        evaluation: processedData.quick_ratio >= 1.0 ? "Low" : processedData.quick_ratio >= 0.8 ? "Medium" : "High",
      },
      {
        factor: "revenue_usd_m",
        evaluation:
          processedData.revenue_usd_m >= 2000 ? "Low" : processedData.revenue_usd_m >= 500 ? "Medium" : "High",
      },
      {
        factor: "revenue_cagr_3y_pct",
        evaluation:
          processedData.revenue_cagr_3y_pct >= 5 ? "Low" : processedData.revenue_cagr_3y_pct >= 0 ? "Medium" : "High",
      },
      {
        factor: "years_in_operation",
        evaluation:
          processedData.years_in_operation >= 10 ? "Low" : processedData.years_in_operation >= 3 ? "Medium" : "High",
      },
      {
        factor: "governance_score_0_100",
        evaluation:
          processedData.governance_score_0_100 >= 75
            ? "Low"
            : processedData.governance_score_0_100 >= 60
              ? "Medium"
              : "High",
      },
      {
        factor: "auditor_tier_code",
        evaluation: processedData.auditor_tier_code === 1 ? "Low" : "High",
      },
      {
        factor: "financials_audited_code",
        evaluation: processedData.financials_audited_code === 1 ? "Low" : "High",
      },
      {
        factor: "esg_controversies_3y",
        evaluation:
          processedData.esg_controversies_3y <= 1 ? "Low" : processedData.esg_controversies_3y <= 3 ? "Medium" : "High",
      },
      {
        factor: "country_risk_0_100",
        evaluation:
          processedData.country_risk_0_100 <= 20 ? "Low" : processedData.country_risk_0_100 <= 40 ? "Medium" : "High",
      },
      {
        factor: "industry_cyclicality_code",
        evaluation:
          processedData.industry_cyclicality_code === 0
            ? "Low"
            : processedData.industry_cyclicality_code === 1
              ? "Medium"
              : "High",
      },
      {
        factor: "fx_revenue_pct",
        evaluation: processedData.fx_revenue_pct <= 20 ? "Low" : processedData.fx_revenue_pct <= 50 ? "Medium" : "High",
      },
      {
        factor: "hedging_policy_code",
        evaluation:
          processedData.hedging_policy_code === 2 ? "Low" : processedData.hedging_policy_code === 1 ? "Medium" : "High",
      },
      {
        factor: "collateral_coverage_pct",
        evaluation:
          processedData.collateral_coverage_pct >= 100
            ? "Low"
            : processedData.collateral_coverage_pct >= 50
              ? "Medium"
              : "High",
      },
      {
        factor: "covenant_quality_code",
        evaluation:
          processedData.covenant_quality_code === 2
            ? "Low"
            : processedData.covenant_quality_code === 1
              ? "Medium"
              : "High",
      },
      {
        factor: "payment_incidents_12m",
        evaluation:
          processedData.payment_incidents_12m === 0
            ? "Low"
            : processedData.payment_incidents_12m <= 2
              ? "Medium"
              : "High",
      },
      {
        factor: "legal_disputes_open",
        evaluation:
          processedData.legal_disputes_open <= 1 ? "Low" : processedData.legal_disputes_open <= 3 ? "Medium" : "High",
      },
      {
        factor: "sanctions_exposure_code",
        evaluation:
          processedData.sanctions_exposure_code === 0
            ? "Low"
            : processedData.sanctions_exposure_code === 1
              ? "Medium"
              : "High",
      },
    ]

    // Check for red flags
    const hasRedFlags =
      processedData.dscr < 1.0 ||
      processedData.interest_coverage < 1.5 ||
      processedData.current_ratio < 0.8 ||
      processedData.sanctions_exposure_code === 2 ||
      processedData.payment_incidents_12m >= 3

    let investmentData = null
    let investmentRisk = "Low"
    let investmentSummary = ""

    // Generate mock investment data based on entity_id
    if (clientData.entity_id) {
      investmentData = generateMockInvestmentData(clientData.entity_id, processedData)
      const investmentAnalysis = analyzeInvestmentRisk(investmentData)
      investmentRisk = investmentAnalysis.risk
      investmentSummary = investmentAnalysis.summary
    }

    // Calculate final evaluation
    let finalEvaluation: "Low" | "Medium" | "High"

    if (hasRedFlags) {
      finalEvaluation = "High"
    } else {
      const lowCount = factors.filter((f) => f.evaluation === "Low").length
      const highCount = factors.filter((f) => f.evaluation === "High").length

      if (highCount > lowCount) {
        finalEvaluation = "High"
      } else if (lowCount > highCount) {
        finalEvaluation = "Low"
      } else {
        finalEvaluation = "Medium"
      }
    }

    // Generate summary with investment risk
    const summary = generateSummary(factors, finalEvaluation, hasRedFlags, investmentRisk, investmentSummary)

    const llmAnalysis = generateMockAnalysis(clientData, processedData, factors, finalEvaluation, investmentData)

    const evaluation = {
      factors,
      summary,
      final_evaluation: finalEvaluation,
      investment_risk: investmentRisk,
      investment_summary: investmentSummary,
      investment_data: investmentData,
      llm_analysis: llmAnalysis,
    }

    return NextResponse.json(evaluation)
  } catch (error) {
    console.error("Risk evaluation failed:", error)
    return NextResponse.json({ error: "Risk evaluation failed" }, { status: 500 })
  }
}

function generateMockInvestmentData(entityId: string, processedData: any) {
  // Generate realistic mock investment data based on company profile
  const baseInvestments = [
    {
      investment_name: "Government Bonds Portfolio",
      asset_class: "Fixed Income",
      market_value_usd_m: (processedData.revenue_usd_m * 0.15).toFixed(1),
      concentration_pct_of_portfolio: "25.0",
      liquidity_bucket: "Daily",
      rating: "AAA",
      issuer_sector: "Government",
      issuer_country: "Singapore",
      pledged_as_collateral: "No",
      related_party: "No",
      last_12m_return_pct: "3.2",
    },
    {
      investment_name: "Corporate Bond Fund",
      asset_class: "Fixed Income",
      market_value_usd_m: (processedData.revenue_usd_m * 0.2).toFixed(1),
      concentration_pct_of_portfolio: "33.3",
      liquidity_bucket: "Daily",
      rating: "A",
      issuer_sector: "Financial Services",
      issuer_country: "Singapore",
      pledged_as_collateral: "No",
      related_party: "No",
      last_12m_return_pct: "4.8",
    },
    {
      investment_name: "Equity Index Fund",
      asset_class: "Equity",
      market_value_usd_m: (processedData.revenue_usd_m * 0.12).toFixed(1),
      concentration_pct_of_portfolio: "20.0",
      liquidity_bucket: "Daily",
      rating: "Not Rated",
      issuer_sector: "Diversified",
      issuer_country: "Global",
      pledged_as_collateral: "No",
      related_party: "No",
      last_12m_return_pct: "8.5",
    },
  ]

  // Add risk-based variations
  if (processedData.debt_to_equity > 2.0) {
    // High leverage companies might have riskier investments
    baseInvestments.push({
      investment_name: "High Yield Bond Fund",
      asset_class: "Fixed Income",
      market_value_usd_m: (processedData.revenue_usd_m * 0.08).toFixed(1),
      concentration_pct_of_portfolio: "13.3",
      liquidity_bucket: "Weekly",
      rating: "BB",
      issuer_sector: "Energy",
      issuer_country: "Various",
      pledged_as_collateral: "Yes",
      related_party: "No",
      last_12m_return_pct: "-2.1",
    })
  }

  if (processedData.current_ratio < 1.2) {
    // Companies with liquidity issues might have illiquid investments
    baseInvestments.push({
      investment_name: "Private Equity Fund",
      asset_class: "Alternative",
      market_value_usd_m: (processedData.revenue_usd_m * 0.05).toFixed(1),
      concentration_pct_of_portfolio: "8.3",
      liquidity_bucket: "Illiquid",
      rating: "Not Rated",
      issuer_sector: "Technology",
      issuer_country: "Various",
      pledged_as_collateral: "No",
      related_party: "Yes",
      last_12m_return_pct: "12.3",
    })
  }

  return baseInvestments
}

function generateMockAnalysis(
  clientData: any,
  processedData: any,
  factors: any[],
  finalEvaluation: string,
  investmentData: any,
) {
  const lowCount = factors.filter((f) => f.evaluation === "Low").length
  const mediumCount = factors.filter((f) => f.evaluation === "Medium").length
  const highCount = factors.filter((f) => f.evaluation === "High").length

  // Generate risk analysis based on evaluation
  let riskAnalysis = ""
  if (finalEvaluation === "Low") {
    riskAnalysis = `**Key Strengths:**
• Strong financial metrics with EBITDA margin of ${processedData.ebitda_margin_pct}% and solid liquidity ratios
• Adequate debt management with debt-to-equity ratio of ${processedData.debt_to_equity}
• Established operations with ${processedData.years_in_operation} years of experience

**Primary Risk Concerns:**
• Monitor industry cyclicality and market conditions
• Ensure continued compliance with governance standards

**Industry & Geographic Context:** Operating in ${clientData.sector} sector in ${clientData.country}, showing resilience in current market conditions.

**Recommendation:** Approved for standard credit terms with regular monitoring of key financial ratios.`
  } else if (finalEvaluation === "High") {
    riskAnalysis = `**Key Strengths:**
• Company has ${processedData.years_in_operation} years of operational experience
• Revenue base of $${processedData.revenue_usd_m}M provides scale

**Primary Risk Concerns:**
• Weak liquidity position with current ratio of ${processedData.current_ratio}
• High leverage indicated by debt-to-equity ratio of ${processedData.debt_to_equity}
• Concerning interest coverage ratio of ${processedData.interest_coverage}x

**Industry & Geographic Context:** ${clientData.sector} sector in ${clientData.country} faces headwinds that compound company-specific risks.

**Recommendation:** Requires enhanced monitoring, additional collateral, or credit enhancement before approval.`
  } else {
    riskAnalysis = `**Key Strengths:**
• Balanced financial profile with ${lowCount} positive risk factors
• Revenue of $${processedData.revenue_usd_m}M indicates adequate scale
• Governance score of ${processedData.governance_score_0_100}/100 shows reasonable controls

**Primary Risk Concerns:**
• ${highCount} risk factors require monitoring and potential mitigation
• Industry and geographic factors need ongoing assessment

**Industry & Geographic Context:** ${clientData.sector} operations in ${clientData.country} present moderate risk profile.

**Recommendation:** Approved with standard terms and regular review of key metrics.`
  }

  // Generate financial health assessment
  const financialStrength =
    processedData.ebitda_margin_pct >= 15 && processedData.current_ratio >= 1.2
      ? 8
      : processedData.ebitda_margin_pct >= 10 && processedData.current_ratio >= 1.0
        ? 6
        : 4

  const financialHealth = `**Financial Strength Score:** ${financialStrength}/10 - ${financialStrength >= 7 ? "Strong fundamentals with solid profitability and liquidity" : financialStrength >= 5 ? "Adequate performance with some areas for improvement" : "Weak fundamentals requiring attention"}

**Liquidity Position:** ${processedData.current_ratio >= 1.5 ? "Strong" : processedData.current_ratio >= 1.0 ? "Adequate" : "Weak"} - Current ratio of ${processedData.current_ratio} and quick ratio of ${processedData.quick_ratio}

**Leverage Analysis:** ${processedData.debt_to_equity <= 1.0 ? "Conservative" : processedData.debt_to_equity <= 2.5 ? "Moderate" : "Aggressive"} - Debt-to-equity of ${processedData.debt_to_equity} with interest coverage of ${processedData.interest_coverage}x

**Growth Trajectory:** ${processedData.revenue_cagr_3y_pct >= 5 ? "Positive" : processedData.revenue_cagr_3y_pct >= 0 ? "Stable" : "Declining"} - 3-year revenue CAGR of ${processedData.revenue_cagr_3y_pct}%

**Key Financial Risks:** ${processedData.debt_to_equity > 2.5 ? "High leverage levels, " : ""}${processedData.current_ratio < 1.0 ? "Liquidity constraints, " : ""}${processedData.interest_coverage < 2.0 ? "Interest coverage concerns" : "Manageable risk profile"}`

  // Generate compliance assessment
  const complianceAssessment = `**Compliance Status:** ${processedData.governance_score_0_100 >= 75 ? "Strong" : processedData.governance_score_0_100 >= 60 ? "Adequate" : "Weak"}

**Governance Quality:** ${processedData.governance_score_0_100 >= 75 ? "High" : processedData.governance_score_0_100 >= 60 ? "Medium" : "Low"} - Score of ${processedData.governance_score_0_100}/100 with ${clientData.auditor_tier} auditor

**Regulatory Risks:** ${processedData.sanctions_exposure_code > 0 ? "Sanctions exposure requires monitoring, " : ""}${processedData.esg_controversies_3y > 1 ? "ESG controversies present, " : ""}${processedData.legal_disputes_open > 1 ? "Multiple legal disputes ongoing" : "Limited regulatory concerns"}

**AML/KYC Status:** ${processedData.payment_incidents_12m === 0 ? "Clean payment history with no incidents" : `${processedData.payment_incidents_12m} payment incidents in last 12 months require review`}

**Recommendations:** ${processedData.governance_score_0_100 < 60 ? "Enhance governance framework, " : ""}${processedData.sanctions_exposure_code > 0 ? "Implement sanctions monitoring, " : ""}Regular compliance monitoring recommended`

  // Generate what-if scenarios
  const whatIfScenarios = JSON.stringify([
    {
      name: "Economic Downturn",
      description: `${clientData.sector} sector faces 20% revenue decline due to economic recession`,
      riskImpact: "increase by 15-25 points",
      affectedMetrics: ["revenue_usd_m", "ebitda_margin_pct", "current_ratio"],
    },
    {
      name: "Interest Rate Rise",
      description: "Interest rates increase by 200 basis points affecting debt servicing",
      riskImpact: "increase by 10-15 points",
      affectedMetrics: ["interest_coverage", "dscr", "debt_to_equity"],
    },
    {
      name: "Operational Improvement",
      description: "Cost optimization program improves margins by 300 basis points",
      riskImpact: "decrease by 8-12 points",
      affectedMetrics: ["ebitda_margin_pct", "current_ratio", "governance_score_0_100"],
    },
  ])

  return {
    riskAnalysis,
    financialHealth,
    complianceAssessment,
    whatIfScenarios,
    generatedAt: new Date().toISOString(),
  }
}

function parseInvestmentCsv(csvText: string) {
  const lines = csvText.trim().split("\n")
  if (lines.length <= 1) return []

  const headers = lines[0].split(",").map((h) => h.replace(/"/g, ""))

  return lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.replace(/"/g, ""))
    const investment: any = {}

    headers.forEach((header, index) => {
      investment[header] = values[index] || ""
    })

    return investment
  })
}

function analyzeInvestmentRisk(investments: any[]) {
  const totalMarketValue = investments.reduce((sum, inv) => sum + Number.parseFloat(inv.market_value_usd_m || 0), 0)

  // Concentration analysis
  const concentrationRisk = analyzeConcentration(investments, totalMarketValue)

  // Liquidity analysis
  const liquidityRisk = analyzeLiquidity(investments)

  // Pledged/Related party analysis
  const pledgedRelatedRisk = analyzePledgedRelated(investments, totalMarketValue)

  // Ratings analysis
  const ratingsRisk = analyzeRatings(investments, totalMarketValue)

  // Performance analysis
  const performanceRisk = analyzePerformance(investments)

  // Sector/Country clustering
  const clusteringRisk = analyzeClustering(investments, totalMarketValue)

  const risks = [concentrationRisk, liquidityRisk, pledgedRelatedRisk, ratingsRisk, performanceRisk, clusteringRisk]

  // Determine overall investment risk
  const highRisks = risks.filter((r) => r === "High").length
  const mediumRisks = risks.filter((r) => r === "Medium").length

  let overallRisk = "Low"
  if (highRisks > 0) {
    overallRisk = "High"
  } else if (mediumRisks >= 2) {
    overallRisk = "Medium"
  }

  const summary = `Investment portfolio shows ${overallRisk.toLowerCase()} risk with ${investments.length} holdings worth $${(totalMarketValue).toFixed(1)}M. Key concerns: concentration (${concentrationRisk}), liquidity (${liquidityRisk}), ratings quality (${ratingsRisk}).`

  return { risk: overallRisk, summary }
}

function analyzeConcentration(investments: any[], totalMV: number) {
  if (totalMV === 0) return "Low"

  const concentrations = investments.map((inv) => Number.parseFloat(inv.concentration_pct_of_portfolio || 0))
  const maxSingle = Math.max(...concentrations)
  const top3 = concentrations
    .sort((a, b) => b - a)
    .slice(0, 3)
    .reduce((sum, c) => sum + c, 0)

  if (maxSingle >= 40 || top3 >= 70) return "High"
  if (maxSingle >= 25 || top3 >= 50) return "Medium"
  return "Low"
}

function analyzeLiquidity(investments: any[]) {
  const illiquidCount = investments.filter(
    (inv) => inv.liquidity_bucket === "Illiquid" || inv.liquidity_bucket === "Monthly",
  ).length

  const illiquidPct = (illiquidCount / investments.length) * 100

  if (illiquidPct >= 60) return "High"
  if (illiquidPct >= 30) return "Medium"
  return "Low"
}

function analyzePledgedRelated(investments: any[], totalMV: number) {
  const pledgedValue = investments
    .filter((inv) => inv.pledged_as_collateral === "Yes")
    .reduce((sum, inv) => sum + Number.parseFloat(inv.market_value_usd_m || 0), 0)

  const relatedValue = investments
    .filter((inv) => inv.related_party === "Yes")
    .reduce((sum, inv) => sum + Number.parseFloat(inv.market_value_usd_m || 0), 0)

  const pledgedPct = totalMV > 0 ? (pledgedValue / totalMV) * 100 : 0
  const relatedPct = totalMV > 0 ? (relatedValue / totalMV) * 100 : 0

  if (pledgedValue > 0 || relatedPct >= 20) return "High"
  if (relatedPct > 0 && relatedPct < 20) return "Medium"
  return "Low"
}

function analyzeRatings(investments: any[], totalMV: number) {
  const subIGValue = investments
    .filter((inv) => {
      const rating = inv.rating
      return rating && (rating.startsWith("BB") || rating.startsWith("B") || rating.includes("junk"))
    })
    .reduce((sum, inv) => sum + Number.parseFloat(inv.market_value_usd_m || 0), 0)

  const subIGPct = totalMV > 0 ? (subIGValue / totalMV) * 100 : 0

  if (subIGPct >= 40) return "High"
  if (subIGPct >= 15) return "Medium"
  return "Low"
}

function analyzePerformance(investments: any[]) {
  const returns = investments.map((inv) => Number.parseFloat(inv.last_12m_return_pct || 0)).filter((ret) => !isNaN(ret))

  if (returns.length === 0) return "Low"

  const avgReturn = returns.reduce((sum, ret) => sum + ret, 0) / returns.length

  if (avgReturn <= -15) return "High"
  if (avgReturn <= -5) return "Medium"
  return "Low"
}

function analyzeClustering(investments: any[], totalMV: number) {
  // Sector clustering
  const sectorMap = new Map()
  investments.forEach((inv) => {
    const sector = inv.issuer_sector
    const value = Number.parseFloat(inv.market_value_usd_m || 0)
    sectorMap.set(sector, (sectorMap.get(sector) || 0) + value)
  })

  const maxSectorPct = totalMV > 0 ? (Math.max(...Array.from(sectorMap.values())) / totalMV) * 100 : 0

  // Country clustering
  const countryMap = new Map()
  investments.forEach((inv) => {
    const country = inv.issuer_country
    const value = Number.parseFloat(inv.market_value_usd_m || 0)
    countryMap.set(country, (countryMap.get(country) || 0) + value)
  })

  const maxCountryPct = totalMV > 0 ? (Math.max(...Array.from(countryMap.values())) / totalMV) * 100 : 0

  const maxClusterPct = Math.max(maxSectorPct, maxCountryPct)

  if (maxClusterPct >= 70) return "High"
  if (maxClusterPct >= 50) return "Medium"
  return "Low"
}

function generateSummary(
  factors: any[],
  finalEvaluation: string,
  hasRedFlags: boolean,
  investmentRisk?: string,
  investmentSummary?: string,
): string {
  const lowCount = factors.filter((f) => f.evaluation === "Low").length
  const mediumCount = factors.filter((f) => f.evaluation === "Medium").length
  const highCount = factors.filter((f) => f.evaluation === "High").length

  let baseSummary = ""

  if (hasRedFlags) {
    baseSummary = `Critical risk factors detected requiring immediate attention. The entity shows concerning liquidity, coverage ratios, or regulatory exposure that override other positive indicators.`
  } else if (finalEvaluation === "Low") {
    baseSummary = `Strong credit profile with ${lowCount} favorable factors. The entity demonstrates solid financial metrics, adequate liquidity, and strong operational fundamentals with minimal risk indicators.`
  } else if (finalEvaluation === "High") {
    baseSummary = `Elevated credit risk with ${highCount} concerning factors. The entity shows weaknesses in key financial ratios, operational metrics, or governance areas requiring careful monitoring.`
  } else {
    baseSummary = `Balanced credit profile with ${mediumCount} factors in acceptable ranges. The entity shows adequate performance across most metrics with some areas for improvement and monitoring.`
  }

  // Add investment summary if available
  if (investmentSummary) {
    baseSummary += ` ${investmentSummary}`
  }

  return baseSummary
}
