// epfo-processor.ts
export interface RawEpfoInput {
  totalEmployees: number;
  newHires: number;
  exits: number;
  onTimePayments: number;
  totalPayments: number;
}

export interface ProcessedEpfoData {
  employeeStability: number;
  payrollTrend: "Expanding" | "Stable" | "Contracting";
  attritionScore: number;
  // Mapped for score engine
  onTimePaymentRatio: number;
  employeeRetentionRate: number;
}

export class EpfoProcessor {
  public static process(data: RawEpfoInput): ProcessedEpfoData {
    if (data.totalEmployees < 0 || data.totalPayments < 0) {
      throw new Error("Invalid EPFO input data");
    }

    const retentionRate = data.totalEmployees > 0 
      ? Math.max(0, (data.totalEmployees - data.exits) / data.totalEmployees)
      : 1.0;
      
    const attritionRate = 1 - retentionRate;
    const attritionScore = Math.max(0, 100 - (attritionRate * 100 * 2)); // Penalty multiplier
    
    const employeeStability = Math.round(retentionRate * 100);

    let payrollTrend: "Expanding" | "Stable" | "Contracting" = "Stable";
    const netChange = data.newHires - data.exits;
    if (netChange > (data.totalEmployees * 0.05)) payrollTrend = "Expanding";
    else if (netChange < -(data.totalEmployees * 0.05)) payrollTrend = "Contracting";

    const onTimePaymentRatio = data.totalPayments > 0 
      ? (data.onTimePayments / data.totalPayments) 
      : 0;

    return {
      employeeStability,
      payrollTrend,
      attritionScore,
      onTimePaymentRatio,
      employeeRetentionRate: retentionRate
    };
  }
}
