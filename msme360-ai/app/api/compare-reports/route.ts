import { NextResponse } from 'next/server';
import { geminiFlash } from '@/lib/gemini';

export async function POST(req: Request) {
  try {
    const { reportA, reportB } = await req.json();

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "dummy-key") {
      console.warn("Using mock AI comparison response due to missing API key");
      await new Promise(resolve => setTimeout(resolve, 1500));
      return NextResponse.json({
        executiveSummary: "The business has shown steady improvement across most financial dimensions, indicating a stronger market position.",
        keyImprovements: [
          "Financial Health Score improved due to better GST compliance.",
          "Cash flow stability increased significantly."
        ],
        regressions: [
          "UPI Transaction volume dropped slightly compared to the older version."
        ],
        businessOutlook: "The business is on a stable upward trajectory, significantly reducing its risk profile and expanding its credit eligibility.",
        financialChanges: [
          "Overall Score increased.",
          "Risk level shifted from High to Medium.",
          "Loan Eligibility amount increased."
        ],
        topRecommendations: [
          "Maintain current GST filing consistency.",
          "Look into diversifying revenue streams to mitigate UPI drop."
        ],
        futureGrowthOpportunities: [
          "Leverage improved credit score to negotiate better loan terms.",
          "Expand digital payment offerings to boost UPI metrics."
        ]
      });
    }

    const systemInstruction = `
You are an expert MSME Financial AI Coach for MSME360 Bank.
The user is comparing two versions of a financial report for their business.
Analyze the differences between Report A (Older/Baseline) and Report B (Newer/Target).

Return a structured JSON object exactly like this:
{
  "executiveSummary": "A 2-3 sentence overview of the comparison.",
  "keyImprovements": ["Improvement 1", "Improvement 2"],
  "regressions": ["Regression 1", "Regression 2 (or 'None')"],
  "businessOutlook": "A 2-3 sentence summary of how the business trajectory has shifted.",
  "financialChanges": ["Change 1", "Change 2", "Change 3"],
  "topRecommendations": ["Action 1 based on the comparison", "Action 2"],
  "futureGrowthOpportunities": ["Opportunity 1", "Opportunity 2"]
}

Do not use markdown blocks around the JSON. Use only the provided data.
`;

    const prompt = `
Report A (Version ${reportA.version}):
Overall Score: ${reportA.healthResult.overallScore}
Risk Level: ${reportA.healthResult.riskLevel}
Loan Eligibility: ${reportA.healthResult.loanEligibility}
Est Loan Amount: ${reportA.loanResult.estimatedAmount}
GST Score: ${reportA.healthResult.breakdown.gst}
Cash Flow Score: ${reportA.healthResult.breakdown.cashFlow}
Revenue Score: ${reportA.healthResult.breakdown.revenue}
UPI Score: ${reportA.healthResult.breakdown.upi}
EPFO Score: ${reportA.healthResult.breakdown.epfo}

Report B (Version ${reportB.version}):
Overall Score: ${reportB.healthResult.overallScore}
Risk Level: ${reportB.healthResult.riskLevel}
Loan Eligibility: ${reportB.healthResult.loanEligibility}
Est Loan Amount: ${reportB.loanResult.estimatedAmount}
GST Score: ${reportB.healthResult.breakdown.gst}
Cash Flow Score: ${reportB.healthResult.breakdown.cashFlow}
Revenue Score: ${reportB.healthResult.breakdown.revenue}
UPI Score: ${reportB.healthResult.breakdown.upi}
EPFO Score: ${reportB.healthResult.breakdown.epfo}

Compare these reports and generate the JSON analysis.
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
    console.error("Compare Reports AI Error:", error);
    return NextResponse.json(
      { error: "Failed to generate comparison insights." },
      { status: 500 }
    );
  }
}
