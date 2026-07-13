"use client";

import React from "react";
import { Search, Filter, RefreshCw, X, LayoutList, List } from "lucide-react";
import type { HistoryFiltersState } from "@/types/history";

interface HistoryFiltersProps {
  filters: HistoryFiltersState;
  updateFilter: <K extends keyof HistoryFiltersState>(key: K, value: HistoryFiltersState[K]) => void;
  resetFilters: () => void;
}

export function HistoryFilters({ filters, updateFilter, resetFilters }: HistoryFiltersProps) {
  const hasActiveFilters =
    filters.search ||
    filters.type !== "all" ||
    filters.riskLevel !== "all" ||
    filters.loanEligibility !== "all" ||
    filters.dateRange !== "all" ||
    filters.sortBy !== "newest";

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-2xl p-4 shadow-sm mb-6 flex flex-col sm:flex-row gap-4 items-center">
      <div className="relative flex-1 w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search assessments, businesses..."
          value={filters.search}
          onChange={(e) => updateFilter("search", e.target.value)}
          className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-gray-900 dark:text-gray-100"
        />
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 hide-scrollbar">
        <select
          value={filters.type}
          onChange={(e) => updateFilter("type", e.target.value as any)}
          className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 whitespace-nowrap"
        >
          <option value="all">All Types</option>
          <option value="financial_health">Financial Health</option>
          <option value="simulation">Simulation</option>
          <option value="loan_readiness">Loan Readiness</option>
          <option value="risk_assessment">Risk Assessment</option>
        </select>

        <select
          value={filters.dateRange}
          onChange={(e) => updateFilter("dateRange", e.target.value as any)}
          className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 whitespace-nowrap"
        >
          <option value="all">All Time</option>
          <option value="today">Today</option>
          <option value="week">Past Week</option>
          <option value="month">Past Month</option>
          <option value="quarter">Past Quarter</option>
        </select>

        <select
          value={filters.sortBy}
          onChange={(e) => updateFilter("sortBy", e.target.value as any)}
          className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 whitespace-nowrap"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="highest_score">Highest Score</option>
          <option value="lowest_score">Lowest Score</option>
        </select>

        <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 shrink-0 hidden sm:block" />

        <div className="flex items-center p-1 bg-gray-100 dark:bg-gray-800 rounded-xl shrink-0">
          <button
            onClick={() => updateFilter("view", "table")}
            className={`p-1.5 rounded-lg transition-colors ${
              filters.view === "table"
                ? "bg-white dark:bg-gray-700 shadow-sm text-indigo-600 dark:text-indigo-400"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            }`}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => updateFilter("view", "timeline")}
            className={`p-1.5 rounded-lg transition-colors ${
              filters.view === "timeline"
                ? "bg-white dark:bg-gray-700 shadow-sm text-indigo-600 dark:text-indigo-400"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            }`}
          >
            <LayoutList className="w-4 h-4" />
          </button>
        </div>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors whitespace-nowrap shrink-0"
          >
            <X className="w-4 h-4" /> Clear
          </button>
        )}
      </div>
    </div>
  );
}
