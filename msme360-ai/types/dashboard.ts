export interface RiskItem {
  id: string
  title: string
  impact: string
}

export type RiskLevel = "Low" | "Medium" | "High" | "Critical"

export interface RiskData {
  level: RiskLevel
  score: number
  topRisks: RiskItem[]
}

export type InsightType = "positive" | "warning" | "opportunity"

export interface AIInsight {
  id: string
  type: InsightType
  text: string
  detail?: string
  metric?: string
}

export interface AIInsightsData {
  lastUpdated: string
  insights: AIInsight[]
}

export interface DashboardSummary {
  financialScore: {
    score: number
    band: "Excellent" | "Good" | "Fair" | "Poor"
    delta: number
  }
  loanEligibility: {
    status: string
    subtitle: string
  }
  revenue: {
    value: string
    subtitle: string
    trend: {
      direction: "up" | "down" | "neutral"
      label: string
    }
  }
  riskLevel: {
    level: RiskLevel
    subtitle: string
  }
}

export interface DashboardData {
  summary: DashboardSummary
  riskData: RiskData
  aiInsights: AIInsightsData
}
