"use client";

import React from "react";
import { BrainCircuit, Sparkles, Building2, Calendar } from "lucide-react";
import type { FinancialContext } from "@/types/ai-coach";

interface ChatHeaderProps {
  context: FinancialContext;
}

export function ChatHeader({ context }: ChatHeaderProps) {
  const riskColor =
    context.riskLevel === "Low" || context.riskLevel === "Excellent" || context.riskLevel === "Good"
      ? "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/40"
      : context.riskLevel === "Medium"
      ? "text-amber-500 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/40"
      : "text-red-500 bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800/40";

  return (
    <div className="sticky top-0 z-20 border-b border-gray-200 dark:border-white/10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-sm">
      <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        
        {/* Left: Branding */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-md">
            <BrainCircuit className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-gray-900 dark:text-gray-100 leading-tight">
                AI Financial Coach
              </h1>
              <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-violet-500 bg-violet-50 dark:bg-violet-900/30 px-2 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3" /> Gemini
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5 text-xs text-gray-500 dark:text-gray-400">
              <Building2 className="w-3.5 h-3.5" />
              <span>{context.businessName}</span>
              <span className="text-gray-300 dark:text-gray-600">•</span>
              <Calendar className="w-3.5 h-3.5" />
              <span>{context.assessmentDate}</span>
            </div>
          </div>
        </div>

        {/* Right: Context Badges */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold uppercase tracking-wider">Score</span>
            <span className="text-sm font-black text-gray-900 dark:text-gray-100">{context.overallScore}/100</span>
          </div>
          <div className="w-px h-8 bg-gray-200 dark:bg-white/10" />
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold uppercase tracking-wider">Risk Level</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-md border ${riskColor}`}>
              {context.riskLevel}
            </span>
          </div>
          <div className="w-px h-8 bg-gray-200 dark:bg-white/10" />
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold uppercase tracking-wider">Loan Status</span>
            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{context.loanEligibility}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
