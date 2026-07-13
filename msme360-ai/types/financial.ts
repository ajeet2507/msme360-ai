export interface GSTCompliance {
  filedOnTime: number;
  totalFilings: number;
  itcUtilization: number;
}

export interface CashFlow {
  monthlyIncome: number;
  monthlyExpenses: number;
  ratio: number;
}

export interface FinancialMetrics {
  gstCompliance: GSTCompliance;
  cashFlow: CashFlow;
  revenueTrend: number;
}
