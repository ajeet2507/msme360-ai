// upi-processor.ts
export interface RawUpiInput {
  totalTransactions: number;
  totalVolume: number;
  previousMonthVolume: number;
  credits: number;
  debits: number;
}

export interface ProcessedUpiData {
  transactionCount: number;
  monthlyGrowth: number;
  digitalScore: number;
  // Mapped for score engine
  monthlyTransactionVolume: number;
  creditToDebitRatio: number;
}

export class UpiProcessor {
  public static process(data: RawUpiInput): ProcessedUpiData {
    if (data.totalTransactions < 0 || data.totalVolume < 0) {
      throw new Error("Invalid UPI input data");
    }

    const monthlyGrowth = data.previousMonthVolume > 0 
      ? ((data.totalVolume - data.previousMonthVolume) / data.previousMonthVolume) * 100 
      : 0;
      
    const creditToDebitRatio = data.debits > 0 ? (data.credits / data.debits) : 1.0;
    
    // Calculate a proprietary digital score (0-100)
    const volumeScore = Math.min(50, (data.totalVolume / 1000000) * 50);
    const ratioScore = Math.min(50, (creditToDebitRatio / 1.5) * 50);
    const digitalScore = Math.round(volumeScore + ratioScore);

    return {
      transactionCount: data.totalTransactions,
      monthlyGrowth: Math.round(monthlyGrowth * 10) / 10,
      digitalScore,
      monthlyTransactionVolume: data.totalVolume,
      creditToDebitRatio
    };
  }
}
