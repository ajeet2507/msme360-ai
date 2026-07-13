import dashboardDataJson from "@/data/financial-dashboard.json";
import { DashboardData, DashboardSummary, RiskData, AIInsightsData } from "@/types/dashboard";

const data = dashboardDataJson as DashboardData;

export function getDashboardData(): DashboardData {
  return data;
}

export function getSummaryData(): DashboardSummary {
  return data.summary;
}

export function getRiskData(): RiskData {
  return data.riskData;
}

export function getAIInsightsData(): AIInsightsData {
  return data.aiInsights;
}

export function getFinancialScore() {
  return data.summary.financialScore;
}
