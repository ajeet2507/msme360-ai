// TODO: Implement ChatWindow component
// Purpose: Full chat UI for the AI Financial Coach page
// Sub-components needed:
//   - <MessageBubble />  — individual message (user | assistant)
//   - <ChatInput />      — text input with send button
//   - <SuggestedPrompts /> — chip buttons for quick prompts
//   - <TypingIndicator /> — animated dots while Gemini is responding
// Design:
//   - Messages scrollable area (auto-scroll to latest)
//   - User bubbles: right-aligned, primary color
//   - AI bubbles: left-aligned, card style with AI avatar
//   - Markdown rendering in AI responses (bold, tables, code blocks)
//   - Mobile: sticky input at bottom of viewport

"use client";

import type { ChatMessageEntry } from "@/types";

interface ChatWindowProps {
  messages: ChatMessageEntry[];
  onSendMessage: (content: string) => void;
  isStreaming?: boolean;
}

export default function ChatWindow({
  messages,
  onSendMessage,
  isStreaming = false,
}: ChatWindowProps) {
  return (
    <div>
      {/* TODO: Replace with full Chat Window UI */}
      <div>
        {messages.map((m) => (
          <div key={m.id}>
            <strong>{m.role}:</strong> {m.content}
          </div>
        ))}
        {isStreaming && <p>AI is typing...</p>}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          // TODO: Implement send
        }}
      >
        <input type="text" placeholder="Ask your AI Coach..." />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
