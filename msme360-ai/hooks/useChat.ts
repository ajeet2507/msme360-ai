// TODO: Implement useChat hook
// Purpose: Manages the AI Financial Coach chat state and API calls
// Returns:
//   - messages: ChatMessageEntry[]
//   - sendMessage: (content: string) => Promise<void>
//   - isStreaming: boolean
//   - clearChat: () => void
//   - error: string | null
//
// Implementation notes:
//   - POST to /api/chat with message history
//   - Handle streaming response (ReadableStream) — append chunks to last message
//   - Persist messages to Firestore after each exchange
//   - Load previous messages from Firestore on mount

"use client";

import type { ChatMessageEntry } from "@/types";

export function useChat(_conversationId?: string) {
  // TODO: Implement chat hook
  return {
    messages: [] as ChatMessageEntry[],
    sendMessage: async (_content: string): Promise<void> => {
      throw new Error("sendMessage — not yet implemented");
    },
    isStreaming: false,
    clearChat: () => { /* TODO */ },
    error: null as string | null,
  };
}
