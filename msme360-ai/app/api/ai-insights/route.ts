import { NextResponse } from 'next/server';
import { geminiFlash } from '@/lib/gemini';
import { buildReportAnalysisPrompt } from '@/lib/ai-prompts';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "dummy-key") {
      console.warn("Using mock AI response due to missing API key");
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      return NextResponse.json({
        executiveSummary: "The business shows a strong operational cash flow but suffers from occasional compliance gaps.",
        strengths: ["Healthy revenue growth (+12% YoY)", "High volume of UPI transactions"],
        weaknesses: ["Delayed GST returns in Q2", "Employee attrition slightly above industry average"],
        riskExplanation: "The assigned risk level reflects the strong revenue offset by minor compliance inconsistencies.",
        financialRecommendations: ["Automate GST filings", "Improve vendor payment terms"],
        loanRecommendation: "Eligible for standard working capital loan up to ₹25L.",
        thirtyDayPlan: ["Clear pending PF challans", "Reconcile Q2 GST data"],
        ninetyDayPlan: ["Implement automated payroll system", "Establish credit line for seasonal dips"]
      });
    }

    const prompt = buildReportAnalysisPrompt(body);
    const result = await geminiFlash.generateContent(prompt);
    const text = result.response.text();
    
    // Extract JSON from markdown if present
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
    console.error("AI Insights Error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI insights." },
      { status: 500 }
    );
  }
}
