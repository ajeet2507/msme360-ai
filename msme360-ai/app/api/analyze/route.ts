// TODO: Implement /api/analyze route
// Method: POST
// Purpose: Send parsed financial data to Gemini for deep analysis
// Input: { userId: string; reportId: string; financialData: FinancialData }
// Output: { insights: AIInsight[]; recommendations: Recommendation[]; summary: string }
//
// Implementation steps:
//   1. Validate request body with zod schema
//   2. Authenticate user via Firebase Admin SDK (verify ID token in Authorization header)
//   3. Load parsed financial data from Firestore (reports/{reportId}/parsedData)
//   4. Construct Gemini prompt using lib/gemini.ts prompt builders
//   5. Call Gemini Flash for fast analysis
//   6. Parse structured JSON response (use Gemini's JSON mode)
//   7. Store analysis results back to Firestore reports/{reportId}/analysis
//   8. Return insights + recommendations to client

import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest): Promise<NextResponse> {
  // TODO: Implement full analysis logic
  return NextResponse.json({ message: "Analyze endpoint — not yet implemented" }, { status: 501 });
}
