"use client";

import React from "react";
import {
  TrendingUp,
  Target,
  CreditCard,
  DollarSign,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";
import type { BusinessImpact as BusinessImpactType } from "@/types/ai-coach";

interface BusinessImpactProps {
  data: BusinessImpactType;
}

// ─── Impact Card ──────────────────────────────────────────────────────────────

interface ImpactCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtitle?: string;
  gradient: string;
  textColor: string;
}

function ImpactCard({ icon, label, value, subtitle, gradient, textColor }: ImpactCardProps) {
  return (
    <div
      className="group relative flex flex-col gap-3 p-5 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-default"
      style={{ background: gradient }}
    >
      <div className="flex items-center justify-between">
        <div className={`flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 ${textColor}`}>
          {icon}
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-1">{label}</p>
        <p className={`text-2xl font-black ${textColor} leading-tight`}>{value}</p>
        {subtitle && <p className="text-xs text-white/50 mt-1">{subtitle}</p>}
      </div>
    </div>
  );
}

// ─── Score Comparison ─────────────────────────────────────────────────────────

function ScoreComparison({
  currentScore,
  potentialScore,
  currentBand,
  potentialBand,
}: {
  currentScore: number;
  potentialScore: number;
  currentBand: string;
  potentialBand: string;
}) {
  return (
    <div className="flex items-center gap-4 p-6 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900/50">
      {/* Current */}
      <div className="flex-1 text-center">
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wider mb-1">
          Current Score
        </p>
        <p className="text-4xl font-black text-gray-700 dark:text-gray-300">{currentScore}</p>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 mt-1 inline-block">
          {currentBand}
        </span>
      </div>

      {/* Arrow */}
      <div className="flex flex-col items-center gap-1 shrink-0">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg">
          <ArrowRight className="w-4 h-4 text-white" />
        </div>
        <span className="text-[10px] text-gray-400 font-medium">90 days</span>
      </div>

      {/* Potential */}
      <div className="flex-1 text-center">
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wider mb-1">
          Potential Score
        </p>
        <p className="text-4xl font-black text-emerald-600 dark:text-emerald-400">{potentialScore}</p>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 mt-1 inline-block">
          {potentialBand}
        </span>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function BusinessImpact({ data }: BusinessImpactProps) {
  const riskGradient =
    data.riskColor === "green"
      ? "linear-gradient(135deg, #059669, #10b981)"
      : data.riskColor === "yellow"
      ? "linear-gradient(135deg, #d97706, #f59e0b)"
      : "linear-gradient(135deg, #dc2626, #ef4444)";

  const cards: ImpactCardProps[] = [
    {
      icon: <CreditCard className="w-5 h-5" />,
      label: "Estimated Credit Limit",
      value: data.estimatedCreditLimit,
      subtitle: "Based on current profile",
      gradient: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
      textColor: "text-white",
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      label: "Revenue Growth Potential",
      value: data.revenueGrowthPotential,
      subtitle: "With recommended actions",
      gradient: "linear-gradient(135deg, #7c3aed, #8b5cf6)",
      textColor: "text-white",
    },
    {
      icon: <ShieldAlert className="w-5 h-5" />,
      label: "Business Risk Level",
      value: data.businessRisk,
      subtitle: "Current risk assessment",
      gradient: riskGradient,
      textColor: "text-white",
    },
    {
      icon: <DollarSign className="w-5 h-5" />,
      label: "Score Improvement",
      value: `+${data.potentialScore - data.currentScore} pts`,
      subtitle: "Achievable in 90 days",
      gradient: "linear-gradient(135deg, #0d9488, #14b8a6)",
      textColor: "text-white",
    },
  ];

  return (
    <section className="space-y-4">
      <div className="flex items-start gap-2">
        <Target className="w-5 h-5 text-indigo-500 dark:text-indigo-400 mt-0.5" />
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Business Impact</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            What your financial improvements unlock over the next 90 days
          </p>
        </div>
      </div>

      {/* Score comparison */}
      <ScoreComparison
        currentScore={data.currentScore}
        potentialScore={data.potentialScore}
        currentBand={data.currentBand}
        potentialBand={data.potentialBand}
      />

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <ImpactCard key={card.label} {...card} />
        ))}
      </div>
    </section>
  );
}
