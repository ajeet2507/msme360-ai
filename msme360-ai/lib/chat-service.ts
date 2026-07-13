export interface ChatMessagePayload {
  financialData: any;
  conversationHistory: { role: "user" | "assistant"; content: string }[];
  userMessage: string;
}

export interface ChatResponse {
  response: string;
  followUpSuggestions: string[];
  confidenceLevel: number;
}

export async function sendChatMessage(payload: ChatMessagePayload): Promise<ChatResponse> {
  const res = await fetch("/api/ai-chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.error || "Failed to communicate with AI Coach");
  }

  return res.json();
}
