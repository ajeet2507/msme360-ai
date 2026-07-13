import { NextResponse } from 'next/server';
import { geminiFlash } from '@/lib/gemini';
import { buildSimulationReportPrompt } from '@/lib/ai-prompts';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "dummy-key") {
      console.warn("Using mock simulation report AI response");
      await new Promise(resolve => setTimeout(resolve, 1200));
      return NextResponse.json({
        executiveSummary: `The simulation scenario "${body.scenarioName}" reveals a meaningful improvement in the business's financial standing, driven by optimized cash flow and improved GST compliance.`,
        strengths: [
          "Simulated revenue growth directly improves the overall health score.",
          "Improved GST compliance reduces compliance risk significantly."
        ],
        weaknesses: [
          "UPI transaction volume still requires growth to reach top-tier status.",
          "EPFO headcount expansion may strain operational costs in the short term."
        ],
        riskExplanation: `Under the "${body.scenarioName}" scenario, the risk profile shifts due to improved revenue metrics and better cash flow margins, reducing dependency on high-risk borrowings.`,
        financialRecommendations: [
          "Prioritize achieving simulated GST compliance targets within 30 days.",
          "Increase digital payment adoption to boost UPI scores sustainably."
        ],
        loanRecommendation: "Based on the simulated profile, this business becomes eligible for a higher working capital loan, potentially up to ₹35L under favorable lending terms.",
        thirtyDayPlan: [
          "File all pending GST returns to align with simulated compliance targets.",
          "Negotiate extended payment terms with top 3 suppliers to improve cash flow."
        ],
        ninetyDayPlan: [
          "Scale UPI-based collections across all customer touchpoints.",
          "Implement a monthly cash flow review process to sustain improvements."
        ]
      });
    }

    const prompt = buildSimulationReportPrompt(body);
    const result = await geminiFlash.generateContent(prompt);
    const text = result.response.text();

    // Robust JSON extraction
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/\{[\s\S]*\}/);
    let parsedResult;
    if (jsonMatch && jsonMatch[0]) {
      const cleanJson = jsonMatch[0].replace(/```json\n|\n```/g, '');
      parsedResult = JSON.parse(cleanJson);
    } else {
      parsedResult = JSON.parse(text);
    }

    return NextResponse.json(parsedResult);
  } catch (error) {
    console.error("Simulation Report AI Error:", error);
    return NextResponse.json(
      { error: "Failed to generate simulation AI insights." },
      { status: 500 }
    );
  }
}
