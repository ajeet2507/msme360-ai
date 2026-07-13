"use client";

import React from "react";
import { BrainCircuit } from "lucide-react";

export function TypingIndicator() {
  return (
    <div className="flex items-start gap-4 p-4 animate-in fade-in duration-300">
      <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-md">
        <BrainCircuit className="w-5 h-5 text-white" />
      </div>
      <div className="flex flex-col gap-2 bg-white dark:bg-gray-800 border border-gray-100 dark:border-white/5 rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm w-fit max-w-[80%]">
        <div className="flex items-center gap-1.5 h-5">
          <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
          <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
        <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Analyzing financial data...
        </span>
      </div>
    </div>
  );
}
