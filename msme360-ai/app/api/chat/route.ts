// TODO: Implement /api/chat route
// Method: POST
// Purpose: Streaming AI chat with Gemini, grounded in user financial context
// Input: { messages: ChatMessage[]; userId: string }
// Output: Streaming text response (SSE via ReadableStream)
//
// Implementation steps:
//   1. Validate request body with zod schema
//   2. Authenticate user (Firebase Admin SDK — verify ID token)
//   3. Fetch user's latest financial score + summary from Firestore
//   4. Build system prompt in lib/gemini.ts that injects financial context
//   5. Call Gemini with conversation history + system prompt
//   6. Stream the response using Next.js ReadableStream
//   7. After completion, persist conversation to Firestore:
//       users/{uid}/conversations/{conversationId}/messages
//
// Streaming pattern:
//   return new Response(stream, { headers: { 'Content-Type': 'text/event-stream' } })

import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest): Promise<NextResponse> {
  // TODO: Implement streaming Gemini chat logic
  return NextResponse.json({ message: "Chat endpoint — not yet implemented" }, { status: 501 });
}
