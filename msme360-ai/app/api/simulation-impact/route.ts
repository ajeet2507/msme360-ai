import { NextResponse } from 'next/server';
import { geminiFlash } from '@/lib/gemini';

export async function POST(req: Request) {
  try {
    const { baseMetrics, simulatedMetrics } = await req.json();

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "dummy-key") {
      console.warn("Using mock AI simulation impact due to missing API key");
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return NextResponse.json({
        whatImproved: "Overall financial health score and cash flow stability have seen strong positive changes.",
        whatDeclined: "Digital transaction ratios dropped slightly, indicating lower UPI utilization relative to expenses.",
        largestPositiveImpact: "Cash Flow Stability (+12 points)",
        largestNegativeImpact: "Digital Payments (-2 points)",
        recommendations: [
          "Maintain current operating margins to sustain the new higher score.",
          "Increase UPI collection efforts to balance the digital transaction ratio.",
          "Apply for the newly unlocked Unsecured Term Loan.",
          "Review vendor payment terms to lock in current cash flow benefits."
        ],
        estimatedTimeline: "15-30 days to stabilize"
      });
    }

    const systemInstruction = `
You are an expert MSME Financial AI Coach for MSME360 Bank.
The user has just run a "What-if" financial simulation. 

Compare the Baseline Metrics with the Simulated Metrics and provide a brief, professional banking impact analysis.
You MUST return your response as a valid JSON object ONLY. Do not use markdown blocks around the JSON.
Do not invent numbers. Use only the data provided.

Structure:
{
  "whatImproved": "A 1-2 sentence summary of what got better.",
  "whatDeclined": "A 1-2 sentence summary of what got worse (or 'No significant declines' if nothing did).",
  "largestPositiveImpact": "The single metric that improved the most, e.g., 'Cash Flow Margin (+15%)'",
  "largestNegativeImpact": "The single metric that dropped the most, e.g., 'GST Compliance (-5%)' or 'None'",
  "recommendations": ["Actionable recommendation 1", "Actionable recommendation 2", "Actionable recommendation 3", "Actionable recommendation 4"],
  "estimatedTimeline": "Estimated time to realize these changes (e.g., '30-45 days')"
}
`;

    const prompt = `
Baseline Metrics:
Score: ${baseMetrics.healthResult.overallScore}
Risk: ${baseMetrics.healthResult.riskLevel}
Loan Eligibility: ${baseMetrics.healthResult.loanEligibility}
Est. Credit: ₹${baseMetrics.loanResult.estimatedAmount}

Simulated Metrics:
Score: ${simulatedMetrics.healthResult.overallScore}
Risk: ${simulatedMetrics.healthResult.riskLevel}
Loan Eligibility: ${simulatedMetrics.healthResult.loanEligibility}
Est. Credit: ₹${simulatedMetrics.loanResult.estimatedAmount}

Please generate the impact analysis JSON.
`;

    const result = await geminiFlash.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      systemInstruction: {
        role: "system",
        parts: [{ text: systemInstruction }]
      }
    });

    const text = result.response.text();
    let parsedResult;
    try {
      const cleanJson = text.replace(/```json\n|\n```|```/g, '').trim();
      parsedResult = JSON.parse(cleanJson);
    } catch (e) {
      console.error("Failed to parse Gemini response as JSON:", text);
      throw new Error("Invalid AI response format");
    }

    return NextResponse.json(parsedResult);
  } catch (error) {
    console.error("Simulation Impact Error:", error);
    return NextResponse.json(
      { error: "Unable to generate impact analysis at this time." },
      { status: 500 }
    );
  }
}
