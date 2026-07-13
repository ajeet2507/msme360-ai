// TODO: Implement SuggestedPrompts component
// Purpose: Quick-action chip buttons above the chat input to pre-fill common questions
// Prompts to include:
//   - "Why is my GST compliance score low?"
//   - "How can I improve my cash flow this quarter?"
//   - "What are the biggest risks in my financial profile?"
//   - "Explain my EPFO compliance status"
//   - "What score do I need to qualify for a business loan?"
// Behavior:
//   - Clicking a chip fills the chat input with that prompt
//   - Hide prompts after user sends first message (or when messages.length > 0)

"use client";

interface SuggestedPromptsProps {
  onSelectPrompt: (prompt: string) => void;
  visible?: boolean;
}

const SUGGESTED_PROMPTS = [
  "Why is my GST compliance score low?",
  "How can I improve my cash flow this quarter?",
  "What are the biggest risks in my financial profile?",
  "Explain my EPFO compliance status",
  "What score do I need to qualify for a business loan?",
] as const;

export default function SuggestedPrompts({
  onSelectPrompt,
  visible = true,
}: SuggestedPromptsProps) {
  if (!visible) return null;

  return (
    <div>
      {/* TODO: Replace with styled chip buttons */}
      {SUGGESTED_PROMPTS.map((prompt) => (
        <button key={prompt} onClick={() => onSelectPrompt(prompt)}>
          {prompt}
        </button>
      ))}
    </div>
  );
}
