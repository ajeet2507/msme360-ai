"use client";

import React from "react";
import { Sparkles, MessageCircleQuestion } from "lucide-react";

interface SuggestedQuestionsProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
  disabled: boolean;
  isInitial?: boolean;
}

export function SuggestedQuestions({ suggestions, onSelect, disabled, isInitial }: SuggestedQuestionsProps) {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className={`flex flex-col gap-3 ${isInitial ? "animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 fill-mode-both max-w-4xl mx-auto w-full" : "max-w-[85%] sm:max-w-[75%] ml-[3.25rem] animate-in fade-in duration-300"}`}>
      
      {isInitial && (
        <div className="flex items-center gap-2 mb-2 px-2">
          <MessageCircleQuestion className="w-5 h-5 text-indigo-500" />
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">
            Suggested starting points
          </h3>
        </div>
      )}

      {!isInitial && (
        <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 dark:text-gray-500 mb-1 ml-1">
          <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          Follow-up suggestions
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(suggestion)}
            disabled={disabled}
            className={`
              text-left text-sm px-4 py-2.5 rounded-xl border transition-all duration-200 
              ${isInitial 
                ? "bg-white dark:bg-gray-800 border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-700 dark:hover:text-indigo-300 hover:shadow-sm"
                : "bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-100 dark:border-indigo-900/30 text-indigo-700 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 hover:border-indigo-200 dark:hover:border-indigo-800/50"
              }
              ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer active:scale-[0.98]"}
            `}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
