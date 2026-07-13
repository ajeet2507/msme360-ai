/**
 * MSME360 AI - Financial Health Score Engine
 * Calculates the overall financial health score based on weighted metrics.
 */

// ─── Input Types ─────────────────────────────────────────────────────────────

export interface GstMetrics {
  onTimeFilingRatio: number; // 0 to 1 (e.g., 0.9 = 90% on time)
  itcUtilizationRatio: number; // 0 to 1 (e.g., 0.75 = 75% utilization)
}

export interface CashFlowMetrics {
  operatingCashFlowMargin: number; // 0 to 1 (e.g., 0.15 = 15% margin)
  debtServiceCoverageRatio: number; // DSCR (e.g., 1.5)
}

export interface RevenueMetrics {
  yoyGrowthRate: number; // e.g., 0.12 = 12% growth
  netProfitMargin: number; // e.g., 0.08 = 8% margin
}

export interface UpiMetrics {
  monthlyTransactionVolume: number; // Total volume in INR
  creditToDebitRatio: number; // (Credits / Debits) e.g., 1.2
}

export interface EpfoMetrics {
  onTimePaymentRatio: number; // 0 to 1
  employeeRetentionRate: number; // 0 to 1
}

export interface ScoreEngineInput {
  gst: GstMetrics;
  cashFlow: CashFlowMetrics;
  revenue: RevenueMetrics;
  upi: UpiMetrics;
  epfo: EpfoMetrics;
}

// ─── Output Types ────────────────────────────────────────────────────────────

export type RiskLevel = "Excellent" | "Good" | "Medium" | "High Risk" | "Critical";
export type LoanEligibility = "Eligible" | "Review Required" | "Not Eligible";

export interface ScoreBreakdown {
  gst: number;
  cashFlow: number;
  revenue: number;
  upi: number;
  epfo: number;
}

export interface FinancialHealthResult {
  overallScore: number;
  riskLevel: RiskLevel;
  loanEligibility: LoanEligibility;
  breakdown: ScoreBreakdown;
}

// ─── Weights Configuration ───────────────────────────────────────────────────

const WEIGHTS = {
  GST: 0.25,
  CASH_FLOW: 0.25,
  REVENUE: 0.20,
  UPI: 0.15,
  EPFO: 0.15,
};

// ─── Scoring Functions ───────────────────────────────────────────────────────

/**
 * Calculates GST Compliance Score (0-100)
 */
export function calculateGSTScore(metrics: GstMetrics): number {
  const filingScore = metrics.onTimeFilingRatio * 60; // Up to 60 points for filing on time
  const itcScore = metrics.itcUtilizationRatio * 40; // Up to 40 points for ITC utilization
  return Math.min(100, Math.round(filingScore + itcScore));
}

/**
 * Calculates Cash Flow Stability Score (0-100)
 */
export function calculateCashFlowScore(metrics: CashFlowMetrics): number {
  // Normalize OCF margin: Assume 20% margin is excellent (60 points)
  const normalizedMargin = Math.min(1, Math.max(0, metrics.operatingCashFlowMargin / 0.20));
  const marginScore = normalizedMargin * 60;

  // Normalize DSCR: Assume DSCR > 2.0 is excellent (40 points)
  const normalizedDscr = Math.min(1, Math.max(0, metrics.debtServiceCoverageRatio / 2.0));
  const dscrScore = normalizedDscr * 40;

  return Math.min(100, Math.round(marginScore + dscrScore));
}

/**
 * Calculates Revenue Growth Score (0-100)
 */
export function calculateRevenueScore(metrics: RevenueMetrics): number {
  // Normalize Growth: Assume 20% YoY growth is excellent (50 points)
  const normalizedGrowth = Math.min(1, Math.max(0, metrics.yoyGrowthRate / 0.20));
  const growthScore = normalizedGrowth * 50;

  // Normalize Profit Margin: Assume 15% profit margin is excellent (50 points)
  const normalizedProfit = Math.min(1, Math.max(0, metrics.netProfitMargin / 0.15));
  const profitScore = normalizedProfit * 50;

  return Math.min(100, Math.round(growthScore + profitScore));
}

/**
 * Calculates Digital Transactions (UPI) Score (0-100)
 */
export function calculateUPIScore(metrics: UpiMetrics): number {
  // Normalize Volume: Assume > 10L monthly volume is excellent (50 points)
  const normalizedVolume = Math.min(1, Math.max(0, metrics.monthlyTransactionVolume / 1000000));
  const volumeScore = normalizedVolume * 50;

  // Normalize Credit/Debit ratio: Assume Ratio > 1.5 is excellent (50 points)
  // Ratio below 1.0 means spending more than receiving, which lowers the score
  const normalizedRatio = Math.min(1, Math.max(0, metrics.creditToDebitRatio / 1.5));
  const ratioScore = normalizedRatio * 50;

  return Math.min(100, Math.round(volumeScore + ratioScore));
}

/**
 * Calculates Employee Stability (EPFO) Score (0-100)
 */
export function calculateEPFOScore(metrics: EpfoMetrics): number {
  const paymentScore = metrics.onTimePaymentRatio * 70; // 70 points for on-time payments
  const retentionScore = metrics.employeeRetentionRate * 30; // 30 points for retention
  
  return Math.min(100, Math.round(paymentScore + retentionScore));
}

// ─── Business Rules ──────────────────────────────────────────────────────────

/**
 * Determines Risk Level based on overall score
 */
function determineRiskLevel(score: number): RiskLevel {
  if (score >= 90) return "Excellent";
  if (score >= 75) return "Good";
  if (score >= 60) return "Medium";
  if (score >= 40) return "High Risk";
  return "Critical";
}

/**
 * Determines Loan Eligibility based on overall score
 */
function determineLoanEligibility(score: number): LoanEligibility {
  if (score >= 80) return "Eligible";
  if (score >= 65) return "Review Required";
  return "Not Eligible";
}

// ─── Main Engine ─────────────────────────────────────────────────────────────

/**
 * Calculates the overall Financial Health Score and returns the complete analysis.
 */
export function calculateOverallHealthScore(input: ScoreEngineInput): FinancialHealthResult {
  // 1. Calculate individual sub-scores
  const gstScore = calculateGSTScore(input.gst);
  const cashFlowScore = calculateCashFlowScore(input.cashFlow);
  const revenueScore = calculateRevenueScore(input.revenue);
  const upiScore = calculateUPIScore(input.upi);
  const epfoScore = calculateEPFOScore(input.epfo);

  // 2. Apply weights to get overall score
  const weightedTotal = 
    (gstScore * WEIGHTS.GST) +
    (cashFlowScore * WEIGHTS.CASH_FLOW) +
    (revenueScore * WEIGHTS.REVENUE) +
    (upiScore * WEIGHTS.UPI) +
    (epfoScore * WEIGHTS.EPFO);
    
  const overallScore = Math.round(weightedTotal);

  // 3. Apply business rules
  const riskLevel = determineRiskLevel(overallScore);
  const loanEligibility = determineLoanEligibility(overallScore);

  // 4. Return structured result
  return {
    overallScore,
    riskLevel,
    loanEligibility,
    breakdown: {
      gst: gstScore,
      cashFlow: cashFlowScore,
      revenue: revenueScore,
      upi: upiScore,
      epfo: epfoScore
    }
  };
}
