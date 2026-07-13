"use client";

import React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { ReportFiltersState, ReportType } from "@/types/report";

interface ReportFiltersProps {
  filters: ReportFiltersState;
  onUpdate: <K extends keyof ReportFiltersState>(key: K, value: ReportFiltersState[K]) => void;
  onReset: () => void;
}

const TYPES: { value: ReportType | "all"; label: string }[] = [
  { value: "all", label: "All Types" },
  { value: "financial_health", label: "Financial Health" },
  { value: "loan_readiness", label: "Loan Readiness" },
  { value: "risk_assessment", label: "Risk Assessment" },
  { value: "ai_advisory", label: "AI Advisory" },
  { value: "executive_summary", label: "Executive Summary" },
];

const RISK_LEVELS = ["all", "Excellent", "Good", "Medium", "High Risk", "Critical"];
const LOAN_ELIGIBILITY = ["all", "Eligible", "Review Required", "Not Eligible"];
const SORT_OPTIONS: { value: ReportFiltersState["sortBy"]; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "highest_score", label: "Highest Score" },
  { value: "lowest_score", label: "Lowest Score" },
];

export function ReportFilters({ filters, onUpdate, onReset }: ReportFiltersProps) {
  const hasActiveFilters =
    filters.search ||
    filters.type !== "all" ||
    filters.riskLevel !== "all" ||
    filters.loanEligibility !== "all" ||
    filters.sortBy !== "newest";

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-5 shadow-sm mb-6">
      <div className="flex flex-wrap gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search reports..."
            value={filters.search}
            onChange={(e) => onUpdate("search", e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        {/* Type */}
        <select
          value={filters.type}
          onChange={(e) => onUpdate("type", e.target.value as ReportFiltersState["type"])}
          className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-700 dark:text-gray-300 focus:outline-none cursor-pointer"
        >
          {TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>

        {/* Risk Level */}
        <select
          value={filters.riskLevel}
          onChange={(e) => onUpdate("riskLevel", e.target.value)}
          className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-700 dark:text-gray-300 focus:outline-none cursor-pointer"
        >
          {RISK_LEVELS.map((r) => (
            <option key={r} value={r}>{r === "all" ? "All Risks" : r}</option>
          ))}
        </select>

        {/* Loan Eligibility */}
        <select
          value={filters.loanEligibility}
          onChange={(e) => onUpdate("loanEligibility", e.target.value)}
          className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-700 dark:text-gray-300 focus:outline-none cursor-pointer"
        >
          {LOAN_ELIGIBILITY.map((l) => (
            <option key={l} value={l}>{l === "all" ? "All Eligibility" : l}</option>
          ))}
        </select>

        {/* Sort */}
        <select
          value={filters.sortBy}
          onChange={(e) => onUpdate("sortBy", e.target.value as ReportFiltersState["sortBy"])}
          className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-700 dark:text-gray-300 focus:outline-none cursor-pointer"
        >
          {SORT_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>

        {/* Reset */}
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-3.5 h-3.5" /> Clear
          </button>
        )}
      </div>
    </div>
  );
}
