"use client";

import React, { useRef, useEffect, useState } from "react";
import { useAIChat } from "@/hooks/useAIChat";
import { ChatHeader } from "./ChatHeader";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { TypingIndicator } from "./TypingIndicator";
import { SuggestedQuestions } from "./SuggestedQuestions";
import { LoanReadinessReport } from "./LoanReadinessReport";
import { FileText, ChevronDown, Sparkles } from "lucide-react";
import type { FinancialContext } from "@/types/ai-coach";

interface AIChatProps {
  context: FinancialContext;
}

export function AIChat({ context }: AIChatProps) {
  const { messages, isLoading, suggestions, sendMessage, retryLastMessage } = useAIChat(context);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [reportOpen, setReportOpen] = useState(false);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-950 relative overflow-hidden">
      
      <ChatHeader context={context} />

      {/* Floating Report Button */}
      <div className="absolute top-20 right-6 z-10 hidden sm:block">
        <button
          onClick={() => setReportOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm font-bold text-gray-700 dark:text-gray-200 group"
        >
          <FileText className="w-4 h-4 text-indigo-500" />
          Generate Readiness Report
        </button>
      </div>

      {/* Mobile Report Button */}
      <div className="sm:hidden px-4 pt-4 pb-2 z-10 bg-gray-50 dark:bg-gray-950">
        <button
          onClick={() => setReportOpen(true)}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 shadow-sm text-sm font-bold text-gray-700 dark:text-gray-200"
        >
          <FileText className="w-4 h-4 text-indigo-500" />
          Generate Readiness Report
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scroll-smooth p-4 sm:p-6 space-y-6 pb-8">
        
        {/* Welcome state / Initial Suggestions */}
        {messages.length === 0 && (
          <div className="max-w-4xl mx-auto pt-8 sm:pt-16 pb-8 flex flex-col items-center text-center space-y-6">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-xl mb-2 animate-in zoom-in duration-500">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-100 mb-2 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100 fill-mode-both">
                How can I help you grow today?
              </h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200 fill-mode-both">
                I'm your AI financial advisor. Ask me about your health score, cash flow, or loan readiness.
              </p>
            </div>
            
            <div className="w-full pt-8">
              <SuggestedQuestions 
                suggestions={suggestions} 
                onSelect={sendMessage} 
                disabled={isLoading} 
                isInitial={true} 
              />
            </div>
          </div>
        )}

        {/* Message List */}
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((msg, idx) => (
            <ChatMessage 
              key={msg.id} 
              message={msg} 
              isLastAI={idx === messages.length - 1 && msg.role === 'assistant'}
              onRetry={retryLastMessage}
            />
          ))}

          {isLoading && <TypingIndicator />}

          {/* Follow-up suggestions (only if messages exist and not loading) */}
          {messages.length > 0 && !isLoading && suggestions.length > 0 && (
            <SuggestedQuestions 
              suggestions={suggestions} 
              onSelect={sendMessage} 
              disabled={isLoading} 
            />
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <ChatInput onSend={sendMessage} disabled={isLoading} />

      <LoanReadinessReport 
        financialContext={context} 
        isOpen={reportOpen} 
        onClose={() => setReportOpen(false)} 
      />

    </div>
  );
}


