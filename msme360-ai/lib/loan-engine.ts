export interface LoanEngineInput {
  overallScore: number;
  gstCompliance: number;
  revenueScore: number;
  cashFlowScore: number;
  upiScore: number;
  epfoStability: number;
  riskLevel: string;
  monthlyRevenue: number; // Raw value in INR
}

export interface LoanProduct {
  id: string;
  name: string;
  maxAmount: number;
  interestRateStr: string;
  tenureStr: string;
}

export interface LoanRecommendationResult {
  eligibleProducts: LoanProduct[];
  estimatedAmount: number;
  confidenceScore: number; // 0-100
  approvalProbability: "High" | "Medium" | "Low";
  requiredImprovements: string[];
  recommendationReason: string;
}

export class LoanEngine {
  public static evaluate(input: LoanEngineInput): LoanRecommendationResult {
    const products: LoanProduct[] = [];
    const improvements: string[] = [];
    let estimatedAmount = 0;
    let confidenceScore = 0;
    
    // Confidence Score Calculation (Weighted based on health metrics)
    // Scale is 0-100
    confidenceScore = Math.round(
      (input.overallScore * 0.4) +
      (input.cashFlowScore * 0.3) +
      (input.gstCompliance * 0.2) +
      (input.upiScore * 0.1)
    );

    const isHighRisk = input.riskLevel === "High Risk" || input.riskLevel === "Critical";

    if (isHighRisk) {
      improvements.push("Improve overall risk profile to become eligible.");
      improvements.push("Stabilize cash flow to demonstrate repayment capacity.");
      
      return {
        eligibleProducts: [],
        estimatedAmount: 0,
        confidenceScore: Math.max(0, confidenceScore - 20),
        approvalProbability: "Low",
        requiredImprovements: improvements,
        recommendationReason: "Business currently presents a high credit risk. Immediate stabilization is required before extending credit."
      };
    }

    // Determine Eligible Products
    if (input.overallScore >= 70 && input.cashFlowScore >= 65) {
      estimatedAmount = input.monthlyRevenue * 3; // 3x Monthly Revenue
      products.push({
        id: "term-loan-1",
        name: "Unsecured Term Loan",
        maxAmount: estimatedAmount,
        interestRateStr: "14% - 16% p.a.",
        tenureStr: "12 - 36 Months"
      });
    }

    if (input.upiScore >= 75) {
      const overdraftAmount = input.monthlyRevenue * 1.5;
      if (estimatedAmount < overdraftAmount) estimatedAmount = overdraftAmount;
      products.push({
        id: "od-1",
        name: "Merchant Overdraft",
        maxAmount: overdraftAmount,
        interestRateStr: "12% p.a.",
        tenureStr: "Renewable Annually"
      });
    }

    if (input.gstCompliance >= 80) {
      products.push({
        id: "invoice-disc-1",
        name: "Invoice Discounting",
        maxAmount: input.monthlyRevenue * 2,
        interestRateStr: "1.5% per month",
        tenureStr: "30 - 90 Days"
      });
    }

    // If still no products but not high risk, offer a micro-loan
    if (products.length === 0) {
      estimatedAmount = input.monthlyRevenue * 0.5;
      products.push({
        id: "micro-1",
        name: "Micro Working Capital",
        maxAmount: estimatedAmount,
        interestRateStr: "18% p.a.",
        tenureStr: "6 - 12 Months"
      });
      improvements.push("Increase UPI transaction volume to unlock Overdraft facilities.");
      improvements.push("Maintain GST filing consistency to unlock Invoice Discounting.");
    } else {
      if (input.gstCompliance < 70) improvements.push("Improve GST filing ratio to access cheaper credit limits.");
      if (input.epfoStability < 60) improvements.push("Stabilize employee retention to improve institutional trust.");
    }

    const approvalProbability = confidenceScore >= 80 ? "High" : confidenceScore >= 60 ? "Medium" : "Low";
    
    let recommendationReason = "";
    if (approvalProbability === "High") {
      recommendationReason = "Excellent cash flow and strong compliance history make this business a prime candidate for immediate lending.";
    } else if (approvalProbability === "Medium") {
      recommendationReason = "Business shows steady revenue, but requires minor compliance optimizations to unlock maximum limits.";
    } else {
      recommendationReason = "Marginal eligibility due to recent metric dips. Proceed with smaller limits or collateral-backed products.";
    }

    return {
      eligibleProducts: products,
      estimatedAmount: Math.round(estimatedAmount),
      confidenceScore,
      approvalProbability,
      requiredImprovements: improvements,
      recommendationReason
    };
  }
}
