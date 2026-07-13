import { calculateOverallHealthScore, ScoreEngineInput } from "@/lib/score-engine";
import { LoanEngine, LoanRecommendationResult } from "@/lib/loan-engine";
import type { SimulationInput, SimulationMetrics } from "@/types/simulation";

export class SimulationEngine {
  /**
   * Maps UI-friendly input to the strict ScoreEngineInput
   */
  private static mapToScoreInput(input: SimulationInput): ScoreEngineInput {
    // Basic mapping heuristics to convert real-world values to 0-1 ratios

    // 1. GST Compliance (UI is 0-100)
    const onTimeFilingRatio = Math.max(0, Math.min(1, input.gstCompliancePercent / 100));
    // Assume ITC utilization moves loosely with GST compliance
    const itcUtilizationRatio = Math.max(0.5, onTimeFilingRatio - 0.1);

    // 2. Revenue & Profitability
    let netProfitMargin = 0;
    if (input.monthlyRevenue > 0) {
      netProfitMargin = (input.monthlyRevenue - input.monthlyExpenses) / input.monthlyRevenue;
    }
    // Simulate YoY growth loosely based on vintage and margin (dummy logic to map UI to engine)
    const yoyGrowthRate = input.businessVintageYears > 1 ? Math.max(0.05, netProfitMargin * 1.5) : 0.05;

    // 3. Cash Flow
    let operatingCashFlowMargin = 0;
    if (input.monthlyRevenue > 0) {
      operatingCashFlowMargin = input.monthlyCashFlow / input.monthlyRevenue;
    }
    // Assume DSCR correlates with OCF margin
    const debtServiceCoverageRatio = Math.max(1.0, operatingCashFlowMargin * 10);

    // 4. UPI & Digital
    // Assume digitalPaymentPercentage drives credit to debit ratio loosely
    const creditToDebitRatio = Math.max(0.8, (input.digitalPaymentPercentage / 100) * 2);

    // 5. EPFO & HR
    // Map employee count and invoice days to stability
    const employeeRetentionRate = input.epfoEmployeeCount > 5 ? 0.9 : 0.7;
    // Map invoice days to on-time payment ratio (fewer days = better payments)
    const onTimePaymentRatio = input.averageInvoiceCollectionDays < 45 ? 0.95 : 0.75;

    return {
      gst: { onTimeFilingRatio, itcUtilizationRatio },
      revenue: { netProfitMargin, yoyGrowthRate },
      cashFlow: { operatingCashFlowMargin, debtServiceCoverageRatio },
      upi: { monthlyTransactionVolume: input.upiTransactionVolume, creditToDebitRatio },
      epfo: { onTimePaymentRatio, employeeRetentionRate }
    };
  }

  /**
   * Evaluates the simulation input using existing engines
   */
  public static evaluate(input: SimulationInput): SimulationMetrics {
    const scoreInput = this.mapToScoreInput(input);
    
    // 1. Calculate Score
    const healthResult = calculateOverallHealthScore(scoreInput);

    // 2. Calculate Loan Eligibility
    const loanResult = LoanEngine.evaluate({
      overallScore: healthResult.overallScore,
      gstCompliance: healthResult.breakdown.gst,
      revenueScore: healthResult.breakdown.revenue,
      cashFlowScore: healthResult.breakdown.cashFlow,
      upiScore: healthResult.breakdown.upi,
      epfoStability: healthResult.breakdown.epfo,
      riskLevel: healthResult.riskLevel,
      monthlyRevenue: input.monthlyRevenue
    });

    return {
      healthResult,
      loanResult
    };
  }
}
