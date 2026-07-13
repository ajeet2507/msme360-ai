"use client";

import React from "react";
import { FileBarChart2, CalendarDays, TrendingUp, CheckCircle2, AlertTriangle } from "lucide-react";

interface ReportCardsProps {
  total: number;
  latest: string;
  avgScore: number;
  eligible: number;
  highRisk: number;
}

export function ReportCards({ total, latest, avgScore, eligible, highRisk }: ReportCardsProps) {
  const cards = [
    {
      label: "Total Reports",
      value: String(total),
      icon: FileBarChart2,
      color: "indigo",
    },
    {
      label: "Latest Assessment",
      value: latest,
      icon: CalendarDays,
      color: "violet",
    },
    {
      label: "Avg. Health Score",
      value: `${avgScore}/100`,
      icon: TrendingUp,
      color: avgScore >= 70 ? "emerald" : avgScore >= 50 ? "amber" : "red",
    },
    {
      label: "Loan Eligible",
      value: String(eligible),
      icon: CheckCircle2,
      color: "emerald",
    },
    {
      label: "High Risk Reports",
      value: String(highRisk),
      icon: AlertTriangle,
      color: highRisk > 0 ? "red" : "gray",
    },
  ];

  const colorMap: Record<string, { bg: string; icon: string; text: string }> = {
    indigo: { bg: "from-indigo-500/10 to-transparent", icon: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400", text: "text-indigo-700 dark:text-indigo-300" },
    violet: { bg: "from-violet-500/10 to-transparent", icon: "bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-400", text: "text-violet-700 dark:text-violet-300" },
    emerald: { bg: "from-emerald-500/10 to-transparent", icon: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400", text: "text-emerald-700 dark:text-emerald-300" },
    amber: { bg: "from-amber-500/10 to-transparent", icon: "bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400", text: "text-amber-700 dark:text-amber-300" },
    red: { bg: "from-red-500/10 to-transparent", icon: "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400", text: "text-red-700 dark:text-red-300" },
    gray: { bg: "from-gray-500/5 to-transparent", icon: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400", text: "text-gray-700 dark:text-gray-300" },
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
      {cards.map(({ label, value, icon: Icon, color }) => {
        const c = colorMap[color];
        return (
          <div key={label} className="relative overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow group">
            <div className={`absolute inset-0 bg-gradient-to-br ${c.bg} opacity-60 pointer-events-none`} />
            <div className="relative">
              <div className={`inline-flex p-2 rounded-xl mb-3 ${c.icon}`}>
                <Icon className="w-4 h-4" />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">{label}</p>
              <p className={`text-xl font-black leading-tight ${c.text}`}>{value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
