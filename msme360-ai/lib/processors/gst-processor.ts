// gst-processor.ts
export interface RawGstInput {
  turnover: number;
  filings: number;
  delayedReturns: number;
  itcClaimed?: number;
  itcAvailable?: number;
}

export interface ProcessedGstData {
  complianceScore: number;
  annualTurnover: number;
  filingRate: number;
  // Mapped for score engine
  onTimeFilingRatio: number;
  itcUtilizationRatio: number;
}

export class GstProcessor {
  public static process(data: RawGstInput): ProcessedGstData {
    if (data.turnover < 0 || data.filings < 0 || data.delayedReturns < 0) {
      throw new Error("Invalid GST input data");
    }

    const totalExpectedFilings = 12; // Assuming annual data
    const actualFilings = Math.min(data.filings, totalExpectedFilings);
    const onTimeFilings = Math.max(0, actualFilings - data.delayedReturns);
    
    const onTimeFilingRatio = actualFilings > 0 ? (onTimeFilings / totalExpectedFilings) : 0;
    const filingRate = Math.round((actualFilings / totalExpectedFilings) * 100);
    
    // Simulate ITC if missing
    const itcClaimed = data.itcClaimed || (data.turnover * 0.05);
    const itcAvailable = data.itcAvailable || (data.turnover * 0.06);
    const itcUtilizationRatio = itcAvailable > 0 ? Math.min(1, itcClaimed / itcAvailable) : 0;

    const complianceScore = Math.round((onTimeFilingRatio * 60) + (itcUtilizationRatio * 40));

    return {
      complianceScore,
      annualTurnover: data.turnover,
      filingRate,
      onTimeFilingRatio,
      itcUtilizationRatio
    };
  }
}
