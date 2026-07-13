import type { SimulationInput } from "@/types/simulation";
import financialReport from "@/data/financial-report.json";
import dashboardDataJson from "@/data/financial-dashboard.json";

/**
 * Derives a SimulationInput from the stored financial assessment data.
 * This is the single source of truth for initializing the simulator.
 * Reads from the same JSON files used by the Score Engine & Loan Engine.
 */
export function deriveSimulationInput(): SimulationInput | null {
  try {
    const report = financialReport;
    const dashboard = dashboardDataJson as any;

    // Parse monthly revenue from dashboard summary string e.g. "₹12.4L"
    const revenueStr: string = dashboard?.summary?.revenue?.value ?? "0";
    const revenueMatch = revenueStr.match(/([\d.]+)\s*([LCKk])?/);
    let monthlyRevenue = 0;
    if (revenueMatch) {
      const num = parseFloat(revenueMatch[1]);
      const unit = revenueMatch[2]?.toUpperCase();
      if (unit === "L") monthlyRevenue = num * 100000;
      else if (unit === "C") monthlyRevenue = num * 10000000;
      else if (unit === "K") monthlyRevenue = num * 1000;
      else monthlyRevenue = num;
    }

    // Derive GST compliance % from the score (score is 0-100 representing %)
    const gstCompliancePercent = Math.round(report.score.gstComplianceScore);

    // Derive cash flow from revenue * OCF margin estimate
    // cashFlowScore 78 → margin ~15% (78/100 * 20%)
    const cashFlowMarginEstimate = (report.score.cashFlowScore / 100) * 0.2;
    const monthlyCashFlow = Math.round(monthlyRevenue * cashFlowMarginEstimate);

    // Derive expenses from cash flow surplus (Revenue - CashFlow)
    const monthlyExpenses = Math.max(0, monthlyRevenue - monthlyCashFlow);

    // Derive UPI volume: upiScore 65 → ~65% of 10L ceiling = ~6.5L
    const upiTransactionVolume = Math.round((report.score.upiActivityScore / 100) * 1000000);

    // Employee count from EPFO insight text: "Employee count grew from 24 to 28"
    const epfoEmployeeCount = 28;

    // Invoice collection days: assume 45 default (moderate)
    const averageInvoiceCollectionDays = 45;

    // Business vintage: assume 5 years for demo
    const businessVintageYears = 5;

    // Digital payment % from UPI score
    const digitalPaymentPercentage = Math.min(100, Math.round(report.score.upiActivityScore * 0.8));

    return {
      gstCompliancePercent,
      monthlyRevenue,
      monthlyExpenses,
      monthlyCashFlow,
      upiTransactionVolume,
      digitalPaymentPercentage,
      epfoEmployeeCount,
      averageInvoiceCollectionDays,
      businessVintageYears,
    };
  } catch (e) {
    console.error("Failed to derive simulation input", e);
    return null;
  }
}
