"use client";

import React from "react";
import { FileText, FlaskConical, TrendingUp, Activity } from "lucide-react";

interface HistoryCardsProps {
  kpis: {
    total: number;
    simulations: number;
    avgScore: number;
    highestScore: number;
    totalActivity: number;
  };
}

export function HistoryCards({ kpis }: HistoryCardsProps) {
  const cards = [
    {
      label: "Total Assessments",
      value: kpis.total,
      icon: FileText,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      label: "Simulations Run",
      value: kpis.simulations,
      icon: FlaskConical,
      color: "text-violet-600 dark:text-violet-400",
      bg: "bg-violet-50 dark:bg-violet-900/20",
    },
    {
      label: "Avg Health Score",
      value: kpis.avgScore,
      icon: TrendingUp,
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-50 dark:bg-emerald-900/20",
    },
    {
      label: "Activity Events",
      value: kpis.totalActivity,
      icon: Activity,
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-50 dark:bg-indigo-900/20",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className={`p-3 rounded-xl ${card.bg}`}>
              <Icon className={`w-6 h-6 ${card.color}`} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
                {card.label}
              </p>
              <p className="text-2xl font-black text-gray-900 dark:text-gray-100 leading-none">
                {card.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
