"use client";

import React from "react";
import { History, BarChart3, RefreshCw } from "lucide-react";

interface HistoryHeaderProps {
  totalCount: number;
  onRefresh: () => void;
}

export function HistoryHeader({ totalCount, onRefresh }: HistoryHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30">
          <History className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-gray-100 tracking-tight">
            Assessment History
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {totalCount} assessment{totalCount !== 1 ? "s" : ""} across all modules
          </p>
        </div>
      </div>

      <button
        onClick={onRefresh}
        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-gray-700 shadow-sm transition-all active:scale-95"
      >
        <RefreshCw className="w-4 h-4" />
        Refresh
      </button>
    </div>
  );
}
