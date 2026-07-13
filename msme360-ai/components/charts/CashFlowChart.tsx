// TODO: Implement CashFlowChart component
// Purpose: 12-month bar/line combo chart showing monthly cash inflow vs outflow
// Library: Recharts (ComposedChart — Bar for income, Line for expenses)
// Props:
//   - data: MonthlyFinancialSummary[]
//   - height?: number (default: 300)
// Design:
//   - X-axis: month labels (Apr, May, Jun...)
//   - Y-axis: INR amounts (formatted: ₹1.2L, ₹5.0L)
//   - Tooltip: show exact amounts on hover
//   - Legend: Income (green) | Expenses (red) | Net Cash Flow (blue line)
//   - Responsive container (fills parent width)

"use client";

interface MonthlyFinancialSummary {
  month: string;
  income: number;
  expenses: number;
  netCashFlow: number;
}

interface CashFlowChartProps {
  data: MonthlyFinancialSummary[];
  height?: number;
}

export default function CashFlowChart({ data, height = 300 }: CashFlowChartProps) {
  return (
    <div style={{ height }}>
      {/* TODO: Replace with Recharts ComposedChart */}
      <p>Cash Flow Chart — {data.length} months of data</p>
    </div>
  );
}
