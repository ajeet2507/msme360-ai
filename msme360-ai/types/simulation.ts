import type { RiskLevel, LoanEligibility, FinancialHealthResult } from "@/lib/score-engine";
import type { LoanRecommendationResult } from "@/lib/loan-engine";

export interface SimulationInput {
  gstCompliancePercent: number; // 0 - 100
  monthlyRevenue: number; // in INR
  monthlyExpenses: number; // in INR
  monthlyCashFlow: number; // in INR
  upiTransactionVolume: number; // in INR
  digitalPaymentPercentage: number; // 0 - 100
  epfoEmployeeCount: number; // raw count
  averageInvoiceCollectionDays: number;
  businessVintageYears: number;
}

export interface SimulationMetrics {
  healthResult: FinancialHealthResult;
  loanResult: LoanRecommendationResult;
}

export interface SimulationImpact {
  whatImproved: string;
  whatDeclined: string;
  largestPositiveImpact: string;
  largestNegativeImpact: string;
  recommendations: string[];
  estimatedTimeline: string;
}

export interface SimulationResult {
  currentMetrics: SimulationMetrics;
  simulatedMetrics: SimulationMetrics;
  impactAnalysis?: SimulationImpact;
}

export interface SavedScenario {
  id: string;
  name: string;
  createdAt: string;
  input: SimulationInput;
  result: SimulationResult;
}
