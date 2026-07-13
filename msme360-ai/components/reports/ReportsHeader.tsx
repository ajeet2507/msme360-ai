"use client";

import React from "react";
import { FileText, ClipboardList, BarChart3, Bot, FlaskConical, FileBarChart2, PlusCircle, Loader2 } from "lucide-react";
import type { ReportType } from "@/types/report";

interface ReportsHeaderProps {
  onGenerate: (type: ReportType) => void;
  isGenerating: boolean;
}

const REPORT_TYPES: { type: ReportType; label: string; icon: React.ElementType; color: string }[] = [
  { type: "financial_health", label: "Financial Health", icon: BarChart3, color: "text-indigo-500" },
  { type: "loan_readiness", label: "Loan Readiness", icon: ClipboardList, color: "text-emerald-500" },
  { type: "risk_assessment", label: "Risk Assessment", icon: FileBarChart2, color: "text-amber-500" },
  { type: "ai_advisory", label: "AI Advisory", icon: Bot, color: "text-violet-500" },
  { type: "executive_summary", label: "Executive Summary", icon: FileText, color: "text-rose-500" },
];

export function ReportsHeader({ onGenerate, isGenerating }: ReportsHeaderProps) {
  const [showMenu, setShowMenu] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  // Close on outside click
  React.useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setShowMenu(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-md">
            <FileBarChart2 className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-gray-100 tracking-tight">
            Reports
          </h1>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 ml-[3.25rem]">
          Professional financial reports powered by your assessment data.
        </p>
      </div>

      <div className="relative" ref={ref}>
        <button
          onClick={() => setShowMenu((v) => !v)}
          disabled={isGenerating}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm transition-colors disabled:opacity-60"
        >
          {isGenerating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <PlusCircle className="w-4 h-4" />
          )}
          Generate Report
        </button>

        {showMenu && (
          <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl z-30 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
            {REPORT_TYPES.map(({ type, label, icon: Icon, color }) => (
              <button
                key={type}
                onClick={() => { onGenerate(type); setShowMenu(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
              >
                <Icon className={`w-4 h-4 ${color} shrink-0`} />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
