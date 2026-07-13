import type { FinancialHealthResult } from "@/lib/score-engine";
import type { LoanRecommendationResult } from "@/lib/loan-engine";

// ─── Report Type ──────────────────────────────────────────────────────────────

export type ReportType =
  | "financial_health"
  | "loan_readiness"
  | "risk_assessment"
  | "ai_advisory"
  | "simulation"
  | "executive_summary";

export type ReportStatus = "Generated" | "Pending" | "Failed";

// ─── AI Section ───────────────────────────────────────────────────────────────

export interface ReportAIInsights {
  executiveSummary: string;
  strengths: string[];
  weaknesses: string[];
  riskExplanation: string;
  financialRecommendations: string[];
  loanRecommendation: string;
  thirtyDayPlan: string[];
  ninetyDayPlan: string[];
}

export interface ReportComparisonAIInsights {
  executiveSummary: string;
  keyImprovements: string[];
  regressions: string[];
  businessOutlook: string;
  financialChanges: string[];
  topRecommendations: string[];
  futureGrowthOpportunities: string[];
}

// ─── Core Report ─────────────────────────────────────────────────────────────

export interface FinancialReport {
  // Identification & Versioning
  id: string;
  businessId: string;
  name: string;
  type: ReportType;
  version: number;
  isLatest: boolean;
  isArchived: boolean;
  
  // Scenario (for simulations)
  scenarioId?: string;
  scenarioName?: string;
  createdFrom?: "simulator" | "manual" | "system";
  
  // Timestamps & Status
  status: ReportStatus;
  createdAt: string;
  updatedAt: string;
  generatedAt: string;
  assessmentDate: string;

  // Business
  businessName: string;
  generatedBy: string;

  // Scores & Eligibility
  healthResult: FinancialHealthResult;
  loanResult: LoanRecommendationResult;

  // Raw inputs for charts
  monthlyRevenue: number;
  monthlyExpenses: number;
  monthlyCashFlow: number;
  gstCompliancePercent: number;
  upiTransactionVolume: number;
  epfoEmployeeCount: number;
  
  // Custom tracking for simulation outputs
  simulationInputs?: any;
  simulationOutputs?: any;

  // AI Section
  aiInsights?: ReportAIInsights;
}

// ─── Filter State ─────────────────────────────────────────────────────────────

export interface ReportFiltersState {
  search: string;
  type: ReportType | "all";
  riskLevel: string;
  loanEligibility: string;
  sortBy: "newest" | "oldest" | "highest_score" | "lowest_score";
}
