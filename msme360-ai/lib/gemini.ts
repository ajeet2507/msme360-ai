import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  console.warn("GEMINI_API_KEY is missing from environment variables.");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "dummy-key");

export const geminiFlash = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
export const geminiPro = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

