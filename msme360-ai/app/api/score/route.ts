// TODO: Implement /api/score route
// Method: POST
// Purpose: Calculate the Financial Health Score from parsed document data
// Input: { userId: string; dataSnapshot: FinancialDataSnapshot }
// Output: { score: FinancialHealthScore; breakdown: ScoreBreakdown }
//
// Scoring model (weights — adjust based on hackathon rubric):
//   - GST Compliance     : 25%  (filing regularity, ITC claim ratio)
//   - Cash Flow Health   : 25%  (bank statement analysis — burn rate, runway)
//   - Profitability      : 20%  (revenue growth, net margin trend)
//   - EPFO Compliance    : 15%  (contribution regularity, headcount stability)
//   - UPI Activity       : 15%  (transaction volume, velocity, receivables ratio)
//
// Implementation steps:
//   1. Validate + authenticate request
//   2. Pass data to lib/score-engine.ts → calculateFinancialHealthScore()
//   3. Store result in Firestore: reports/{reportId}/score
//   4. Return score object to client

import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest): Promise<NextResponse> {
  // TODO: Implement score calculation logic
  return NextResponse.json({ message: "Score endpoint — not yet implemented" }, { status: 501 });
}
