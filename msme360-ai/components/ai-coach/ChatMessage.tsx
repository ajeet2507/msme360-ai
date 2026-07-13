"use client";

import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import { User, BrainCircuit, Copy, CheckCircle2, RotateCcw } from "lucide-react";
import type { ConversationMessage } from "@/hooks/useAIChat";

interface ChatMessageProps {
  message: ConversationMessage;
  isLastAI: boolean;
  onRetry?: () => void;
}

export function ChatMessage({ message, isLastAI, onRetry }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const timeString = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`flex items-start gap-4 p-4 animate-in fade-in slide-in-from-bottom-2 duration-300 ${isUser ? "flex-row-reverse" : ""}`}>
      
      {/* Avatar */}
      <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center shadow-md ${
        isUser 
          ? "bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900" 
          : "bg-gradient-to-br from-indigo-500 to-violet-500 text-white"
      }`}>
        {isUser ? <User className="w-5 h-5" /> : <BrainCircuit className="w-5 h-5" />}
      </div>

      {/* Message Bubble */}
      <div className={`flex flex-col gap-1 max-w-[85%] sm:max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
        <div className="flex items-center gap-2 px-1 mb-0.5">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
            {isUser ? "You" : "AI Coach"}
          </span>
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">
            {timeString}
          </span>
        </div>

        <div className={`relative group px-5 py-4 shadow-sm text-sm leading-relaxed ${
          isUser 
            ? "bg-indigo-600 text-white rounded-2xl rounded-tr-sm" 
            : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-white/5 rounded-2xl rounded-tl-sm"
        }`}>
          {isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : (
            <div className="prose prose-sm dark:prose-invert prose-indigo max-w-none">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>

        {/* Action Buttons (Only for AI) */}
        {!isUser && (
          <div className="flex items-center gap-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800 transition-colors"
              title="Copy message"
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
            {isLastAI && onRetry && (
              <button
                onClick={onRetry}
                className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:text-gray-400 dark:hover:text-indigo-400 dark:hover:bg-indigo-900/30 transition-colors"
                title="Regenerate response"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retry
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
