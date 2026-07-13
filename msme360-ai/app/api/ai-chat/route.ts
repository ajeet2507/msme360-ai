import { NextResponse } from 'next/server';
import { geminiFlash } from '@/lib/gemini';
import { AI_COACH_SYSTEM_PROMPT } from '@/lib/ai-prompts';

export async function POST(req: Request) {
  try {
    const { financialContext, conversationHistory, userMessage } = await req.json();

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "dummy-key") {
      console.warn("Using mock AI chat response due to missing API key");
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return NextResponse.json({
        response: `Mock AI response to: "${userMessage}".\n\nYour overall score is **${financialContext?.overallScore}** and risk level is **${financialContext?.riskLevel}**. Recommendations are AI-generated estimates based on the available financial information.`,
        suggestions: [
          "Explain my Financial Health Score",
          "Improve GST Compliance",
          "Reduce Business Risk"
        ],
        confidenceLevel: "High"
      });
    }

    const systemInstruction = `
${AI_COACH_SYSTEM_PROMPT}

You are analyzing the following business:
Business Name: ${financialContext?.businessName}
Overall Score: ${financialContext?.overallScore}/100
Risk Level: ${financialContext?.riskLevel}
Loan Eligibility: ${financialContext?.loanEligibility}
Assessment Date: ${financialContext?.assessmentDate}

Key Metrics:
GST: ${financialContext?.gst}
Cash Flow: ${financialContext?.cashFlow}
Revenue: ${financialContext?.revenue}
UPI: ${financialContext?.upi}
EPFO: ${financialContext?.epfo}

CRITICAL REQUIREMENT:
You MUST return your response as a valid JSON object ONLY, with no markdown code blocks around the JSON.
The JSON must have this exact structure:
{
  "response": "Your markdown formatted response to the user's message here. Always include the required AI disclaimer at the end.",
  "suggestions": ["Follow-up Question 1", "Follow-up Question 2", "Follow-up Question 3"],
  "confidenceLevel": "High | Medium | Low"
}

Do not include any text outside the JSON object.
`;

    const chat = geminiFlash.startChat({
      history: conversationHistory?.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      })) || [],
      systemInstruction: {
        role: "system",
        parts: [{ text: systemInstruction }]
      }
    });

    const result = await chat.sendMessage(userMessage);
    const text = result.response.text();

    let parsedResult;
    try {
      // Try to parse the text directly first, stripping any accidental markdown blocks
      const cleanJson = text.replace(/```json\n|\n```|```/g, '').trim();
      parsedResult = JSON.parse(cleanJson);
    } catch (e) {
      console.error("Failed to parse Gemini response as JSON:", text);
      // Fallback
      parsedResult = {
        response: text, // Raw text fallback
        suggestions: ["Explain my Financial Health Score", "Improve Cash Flow", "Reduce Business Risk"],
        confidenceLevel: "Medium"
      };
    }

    return NextResponse.json(parsedResult);
  } catch (error) {
    console.error("AI Chat Error:", error);
    return NextResponse.json(
      { error: "We're temporarily unable to generate AI recommendations." },
      { status: 500 }
    );
  }
}
