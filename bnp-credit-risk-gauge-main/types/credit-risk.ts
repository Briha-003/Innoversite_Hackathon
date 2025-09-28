export interface CreditRiskData {
  entity_id: string
  entity_name: string
  sector: string
  country: string
  revenue_usd_m: string
  ebitda_margin_pct: string
  ebit_margin_pct: string
  cash_usd_m: string
  total_assets_usd_m: string
  equity_usd_m: string
  net_debt_usd_m: string
  debt_to_equity: string
  interest_expense_usd_m: string
  interest_coverage: string
  operating_cf_usd_m: string
  capex_usd_m: string
  fcf_usd_m: string
  dscr: string
  current_ratio: string
  quick_ratio: string
  dso_days: string
  dpo_days: string
  dio_days: string
  revenue_cagr_3y_pct: string
  years_in_operation: string
  ownership_type: string
  auditor_tier: string
  governance_score_0_100: string
  esg_controversies_3y: string
  country_risk_0_100: string
  industry_cyclicality: string
  fx_revenue_pct: string
  hedging_policy: string
  collateral_coverage_pct: string
  covenant_quality: string
  payment_incidents_12m: string
  legal_disputes_open: string
  sanctions_exposure: string
  financials_audited: string
  PD_1y_pct: string
  LGD_pct: string
  EAD_usd_m: string
  risk_bucket: string
  implied_rating: string
}

export interface RiskEvaluation {
  factors: Array<{
    factor: string
    evaluation: "Low" | "Medium" | "High"
  }>
  summary: string
  final_evaluation: "Low" | "Medium" | "High"
}
