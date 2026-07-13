"use client";

import React, { useRef, useEffect } from "react";
import { SendHorizonal } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInput = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    const val = textareaRef.current?.value.trim();
    if (val && !disabled) {
      onSend(val);
      if (textareaRef.current) {
        textareaRef.current.value = "";
        textareaRef.current.style.height = "auto";
      }
    }
  };

  // Focus on mount
  useEffect(() => {
    if (!disabled) {
      textareaRef.current?.focus();
    }
  }, [disabled]);

  return (
    <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-white/10">
      <div className="max-w-4xl mx-auto relative flex items-end gap-3 p-2 bg-gray-50 dark:bg-gray-800/50 rounded-3xl border border-gray-200 dark:border-white/10 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500/50 transition-all">
        <textarea
          ref={textareaRef}
          disabled={disabled}
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything about your business finances..."
          className="flex-1 max-h-[200px] min-h-[44px] bg-transparent resize-none py-3 px-4 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none disabled:opacity-50"
          rows={1}
        />
        <button
          onClick={handleSubmit}
          disabled={disabled}
          className="shrink-0 mb-1 mr-1 p-2.5 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-gray-300 dark:disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors shadow-sm"
          title="Send (Enter)"
        >
          <SendHorizonal className="w-5 h-5" />
        </button>
      </div>
      <div className="max-w-4xl mx-auto mt-2 text-center">
        <p className="text-[10px] text-gray-400 dark:text-gray-500">
          Press <kbd className="px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-800 font-sans">Enter</kbd> to send, <kbd className="px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-800 font-sans">Shift + Enter</kbd> for new line. AI recommendations are estimates.
        </p>
      </div>
    </div>
  );
}
