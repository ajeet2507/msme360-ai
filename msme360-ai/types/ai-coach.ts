/**
 * AI Coach – Shared Type Definitions
 *
 * All UI components and the data builder (`lib/ai-coach-data.ts`) consume from here.
 * This file is designed to be Phase 3 (Chat) compatible – all financial context
 * types are also exported for the chat message enrichment pipeline.
 */

// ─── Financial Context (reused by Phase 3 Chat) ───────────────────────────────

export interface FinancialContext {
  businessName: string;
  overallScore: number;
  scoreBand: ScoreBand;
  financialGrade: FinancialGrade;
  riskLevel: string;
  loanEligibility: string;
  assessmentDate: string;
  gstScore: number;
  cashFlowScore: number;
  revenueScore: number;
  upiScore: number;
  epfoScore: number;
}

// ─── Score / Grade ────────────────────────────────────────────────────────────

export type ScoreBand = "Excellent" | "Good" | "Fair" | "Poor";

export type FinancialGrade = "A+" | "A" | "B+" | "B" | "C+" | "C" | "D";

// ─── Executive Summary ────────────────────────────────────────────────────────

export interface ExecutiveSummary {
  businessName: string;
  overallScore: number;
  scoreBand: ScoreBand;
  financialGrade: FinancialGrade;
  riskLevel: string;
  loanEligibility: string;
  aiSummary: string;
  assessmentDate: string;
  /** Colour for the gauge/badge – derived from score */
  scoreColor: string;
}

// ─── Strengths & Weaknesses ───────────────────────────────────────────────────

export type DimensionIcon = "gst" | "cashflow" | "revenue" | "upi" | "epfo";

export interface BusinessStrength {
  key: string;
  label: string;
  score: number;
  secondaryInsight: string;
  primaryInsight: string;
  icon: DimensionIcon;
  /** Delta vs previous period */
  delta: number;
}

export interface BusinessWeakness {
  key: string;
  label: string;
  score: number;
  primaryInsight: string;
  secondaryInsight: string;
  icon: DimensionIcon;
  delta: number;
  /** Score needed to move to next band */
  targetScore: number;
}

// ─── Recommendations ──────────────────────────────────────────────────────────

export type RecommendationPriority = "HIGH" | "MEDIUM" | "LOW";
export type RecommendationStatus = "Pending" | "In Progress" | "Completed";

export interface FinancialRecommendation {
  id: string;
  title: string;
  description: string;
  priority: RecommendationPriority;
  estimatedImpact: string;
  /** Numeric score points expected */
  estimatedScoreImprovement: number;
  category: string;
  categoryLabel: string;
  timeline: string;
  businessImpact: string;
  status: RecommendationStatus;
}

// ─── Loan Advisor ─────────────────────────────────────────────────────────────

export interface LoanAdvisorData {
  recommendedProductName: string;
  estimatedAmount: number;
  /** Formatted display string e.g. ₹3.72L */
  estimatedAmountFormatted: string;
  approvalProbability: "High" | "Medium" | "Low";
  confidenceScore: number;
  reason: string;
  requiredImprovements: string[];
  nextSteps: string[];
  eligibleProducts: Array<{
    id: string;
    name: string;
    maxAmount: number;
    interestRateStr: string;
    tenureStr: string;
  }>;
}

// ─── Business Impact ──────────────────────────────────────────────────────────

export interface ImprovementMetric {
  label: string;
  currentValue: string;
  projectedValue: string;
  unit: string;
  deltaLabel: string;
  isPositive: boolean;
}

export interface BusinessImpact {
  currentScore: number;
  potentialScore: number;
  currentBand: ScoreBand;
  potentialBand: ScoreBand;
  estimatedCreditLimit: string;
  revenueGrowthPotential: string;
  riskReduction: string;
  businessStability: string;
  futureLoanEligibility: string;
  businessRisk: string;
  riskColor: "green" | "yellow" | "red";
  improvementMetrics: ImprovementMetric[];
}

// ─── 30-Day Action Plan ───────────────────────────────────────────────────────

export type WeekStatus = "Upcoming" | "In Progress" | "Completed";

export interface ActionTask {
  task: string;
  priority: "high" | "medium" | "low";
}

export interface ActionWeek {
  week: number;
  label: string;
  goal: string;
  focus: string;
  tasks: ActionTask[];
  expectedImprovement: string;
  status: WeekStatus;
}

// ─── 90-Day Roadmap ───────────────────────────────────────────────────────────

export interface RoadmapMilestone {
  month: string;
  title: string;
  description: string;
  expectedScore: number;
  expectedLoanEligibility: string;
  businessOutcome: string;
  color: "blue" | "indigo" | "violet";
}

// ─── Master Coach Data Object ─────────────────────────────────────────────────

export interface AICoachData {
  /** Section 1 */
  executiveSummary: ExecutiveSummary;
  /** Financial context – consumed by Phase 3 Chat */
  financialContext: FinancialContext;
  /** Section 2 */
  strengths: BusinessStrength[];
  weaknesses: BusinessWeakness[];
  /** Section 3 */
  recommendations: FinancialRecommendation[];
  /** Section 4 */
  loanAdvisor: LoanAdvisorData;
  /** Section 5 */
  businessImpact: BusinessImpact;
  /** Section 6 */
  actionWeeks: ActionWeek[];
  /** Section 7 */
  roadmapMilestones: RoadmapMilestone[];
}
