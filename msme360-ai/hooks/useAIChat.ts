import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';

export interface ConversationMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const INITIAL_SUGGESTIONS = [
  "Explain my Financial Health Score",
  "Improve GST Compliance",
  "Increase Loan Eligibility",
  "Improve Cash Flow",
  "Generate 30-Day Action Plan",
  "Generate 90-Day Growth Plan",
  "Reduce Business Risk",
  "Which loan should I apply for?"
];

export function useAIChat(financialContext: any) {
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: ConversationMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    const updatedMessages = [...messages, userMessage].slice(-10);
    setMessages(updatedMessages);
    setIsLoading(true);
    setSuggestions([]); // Clear suggestions while waiting

    try {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          financialContext,
          conversationHistory: messages.map(m => ({ role: m.role, content: m.content })),
          userMessage: content
        })
      });

      if (!response.ok) {
        throw new Error("We're temporarily unable to generate AI recommendations.");
      }

      const data = await response.json();

      const aiMessage: ConversationMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: data.response || "No response generated.",
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiMessage].slice(-10));
      setSuggestions(data.suggestions?.slice(0, 3) || INITIAL_SUGGESTIONS.slice(0, 3));
    } catch (error: any) {
      toast.error(error.message || "Failed to connect to AI Coach");
      // Add error message as a system response or keep state for retry?
      // For now, we rely on toast, but the user requested a retry button. 
      // We will handle retry in the UI component, this hook just manages state.
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading, financialContext]);

  const retryLastMessage = useCallback(() => {
    const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
    if (lastUserMessage) {
      // Remove the last message and resend it
      setMessages(prev => prev.filter(m => m.id !== lastUserMessage.id));
      sendMessage(lastUserMessage.content);
    }
  }, [messages, sendMessage]);

  return {
    messages,
    isLoading,
    suggestions,
    sendMessage,
    retryLastMessage
  };
}
