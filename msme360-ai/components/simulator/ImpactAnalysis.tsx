"use client";

import React from "react";
import { Sparkles, BrainCircuit, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Loader2 } from "lucide-react";
import type { SimulationResult } from "@/types/simulation";

interface ImpactAnalysisProps {
  result: SimulationResult;
  isLoading: boolean;
  onGenerate: () => void;
}

export function ImpactAnalysis({ result, isLoading, onGenerate }: ImpactAnalysisProps) {
  const impact = result.impactAnalysis;

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-8 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        <div>
          <h3 className="font-bold text-gray-900 dark:text-gray-100">Analyzing Impact</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Gemini is evaluating your financial scenario...</p>
        </div>
      </div>
    );
  }

  if (!impact) {
    return (
      <div className="bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-950/30 dark:to-violet-950/30 border border-indigo-100 dark:border-indigo-800/30 rounded-3xl p-8 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
          <BrainCircuit className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900 dark:text-gray-100 text-lg">AI Impact Analysis</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mt-1">Generate a deep-dive AI assessment of how these simulated changes impact your business trajectory.</p>
        </div>
        <button
          onClick={onGenerate}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-colors"
        >
          <Sparkles className="w-4 h-4" /> Analyze Scenario
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <BrainCircuit className="w-4 h-4" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-gray-100">AI Impact Analysis</h3>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-violet-500 bg-violet-50 dark:bg-violet-900/30 px-2 py-1 rounded-md">
          Gemini
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> What Improved
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{impact.whatImproved}</p>
          </div>
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
              <TrendingDown className="w-3.5 h-3.5 text-red-500" /> What Declined
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{impact.whatDeclined}</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 rounded-xl">
            <h4 className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1 flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" /> Largest Positive Impact
            </h4>
            <p className="text-sm font-bold text-emerald-900 dark:text-emerald-300">{impact.largestPositiveImpact}</p>
          </div>
          <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 rounded-xl">
            <h4 className="text-xs font-semibold text-red-700 dark:text-red-400 mb-1 flex items-center gap-1">
              <ArrowDownRight className="w-3 h-3" /> Largest Negative Impact
            </h4>
            <p className="text-sm font-bold text-red-900 dark:text-red-300">{impact.largestNegativeImpact}</p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100 dark:border-white/5">
        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3">AI Recommendations</h4>
        <ul className="space-y-2">
          {impact.recommendations.map((rec, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
              <span>{rec}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-gray-500 dark:text-gray-500 mt-4 italic">
          Estimated timeline to realize these changes: {impact.estimatedTimeline}
        </p>
      </div>
    </div>
  );
}
