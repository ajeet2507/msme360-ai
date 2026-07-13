// aa-processor.ts
export interface RawAaInput {
  averageMonthlyBalance: number;
  inflows: number;
  outflows: number;
  emiObligations: number;
}

export interface ProcessedAaData {
  cashFlow: "Positive" | "Negative" | "Neutral";
  bankBalance: number;
  liquidityScore: number;
  // Mapped for score engine
  operatingCashFlowMargin: number;
  debtServiceCoverageRatio: number;
  yoyGrowthRate: number; // Inferred or passed
  netProfitMargin: number; // Inferred or passed
}

export class AaProcessor {
  public static process(data: RawAaInput): ProcessedAaData {
    if (data.averageMonthlyBalance < 0 || data.inflows < 0 || data.outflows < 0) {
      throw new Error("Invalid Account Aggregator input data");
    }

    const netCashFlow = data.inflows - data.outflows;
    let cashFlowStatus: "Positive" | "Negative" | "Neutral" = "Neutral";
    if (netCashFlow > (data.inflows * 0.05)) cashFlowStatus = "Positive";
    else if (netCashFlow < -(data.inflows * 0.05)) cashFlowStatus = "Negative";

    // OCF Margin (simplified based on bank flows)
    const operatingCashFlowMargin = data.inflows > 0 ? (netCashFlow / data.inflows) : 0;
    
    // DSCR
    const ebitdaEstimate = netCashFlow + data.emiObligations; // Very rough proxy
    const debtServiceCoverageRatio = data.emiObligations > 0 ? (ebitdaEstimate / data.emiObligations) : 3.0; // Assume good if no EMI

    // Liquidity Score
    const liquidityScore = Math.min(100, Math.max(0, Math.round((data.averageMonthlyBalance / (data.outflows / 30)) * 20))); // Days of outflows supported

    // Simplified revenue metrics inferred from AA data
    const netProfitMargin = Math.max(0, operatingCashFlowMargin * 0.8); // Proxy
    const yoyGrowthRate = 0.10; // Default proxy, ideally passed from real historical data

    return {
      cashFlow: cashFlowStatus,
      bankBalance: data.averageMonthlyBalance,
      liquidityScore,
      operatingCashFlowMargin,
      debtServiceCoverageRatio,
      yoyGrowthRate,
      netProfitMargin
    };
  }
}
