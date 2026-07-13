"use client";

import React from "react";
import {
  Zap,
  Clock,
  TrendingUp,
  Building2,
  AlertCircle,
  ArrowUp,
  CheckCircle2,
  ChevronRight,
  Tag,
} from "lucide-react";
import type { FinancialRecommendation, RecommendationPriority, RecommendationStatus } from "@/types/ai-coach";

interface RecommendationsProps {
  recommendations: FinancialRecommendation[];
}

// ─── Priority Config ──────────────────────────────────────────────────────────

const PRIORITY_CONFIG: Record<
  RecommendationPriority,
  {
    label: string;
    badgeClass: string;
    accentColor: string;
    icon: React.ReactNode;
    borderClass: string;
  }
> = {
  HIGH: {
    label:       "High Priority",
    badgeClass:  "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-800/50",
    accentColor: "#ef4444",
    icon:        <AlertCircle className="w-3.5 h-3.5" />,
    borderClass: "border-red-200 dark:border-red-900/40",
  },
  MEDIUM: {
    label:       "Medium Priority",
    badgeClass:  "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800/50",
    accentColor: "#f59e0b",
    icon:        <Zap className="w-3.5 h-3.5" />,
    borderClass: "border-amber-200 dark:border-amber-900/40",
  },
  LOW: {
    label:       "Low Priority",
    badgeClass:  "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-800/50",
    accentColor: "#3b82f6",
    icon:        <ChevronRight className="w-3.5 h-3.5" />,
    borderClass: "border-blue-200 dark:border-blue-900/40",
  },
};

// ─── Status Badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: RecommendationStatus }) {
  if (status === "Completed") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40">
        <CheckCircle2 className="w-2.5 h-2.5" />Done
      </span>
    );
  }
  if (status === "In Progress") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800/40">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />In Progress
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-white/10">
      Pending
    </span>
  );
}

// ─── Recommendation Card ──────────────────────────────────────────────────────

function RecommendationCard({ rec }: { rec: FinancialRecommendation }) {
  const cfg = PRIORITY_CONFIG[rec.priority];

  return (
    <div
      className={`group relative flex flex-col gap-4 rounded-2xl border ${cfg.borderClass} bg-white dark:bg-gray-900/50 overflow-hidden hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200`}
    >
      {/* Accent top stripe */}
      <div
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{
          background: `linear-gradient(90deg, ${cfg.accentColor}, transparent)`,
        }}
      />

      <div className="p-6 pt-5 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mt-1">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div
              className="shrink-0 flex items-center justify-center w-9 h-9 rounded-xl border"
              style={{
                background: `${cfg.accentColor}18`,
                borderColor: `${cfg.accentColor}35`,
                color: cfg.accentColor,
              }}
            >
              {cfg.icon}
            </div>
            <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm leading-snug">
              {rec.title}
            </h3>
          </div>
          <div className="flex flex-col items-end gap-1 shrink-0">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${cfg.badgeClass}`}>
              {cfg.label}
            </span>
            <StatusBadge status={rec.status} />
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{rec.description}</p>

        {/* 4-metric row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <MetricChip
            icon={<ArrowUp className="w-3 h-3 text-emerald-500" />}
            label="Score Impact"
            value={rec.estimatedImpact}
          />
          <MetricChip
            icon={<Clock className="w-3 h-3 text-blue-500" />}
            label="Timeline"
            value={rec.timeline}
          />
          <MetricChip
            icon={<Building2 className="w-3 h-3 text-violet-500" />}
            label="Category"
            value={rec.categoryLabel}
          />
          <MetricChip
            icon={<Tag className="w-3 h-3 text-amber-500" />}
            label="Improvement"
            value={`+${rec.estimatedScoreImprovement} pts`}
          />
        </div>

        {/* Business impact footer */}
        <div className="flex items-start gap-2 pt-3 border-t border-gray-100 dark:border-white/5">
          <TrendingUp className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400 mt-0.5 shrink-0" />
          <p className="text-xs text-gray-500 dark:text-gray-400">{rec.businessImpact}</p>
        </div>
      </div>
    </div>
  );
}

function MetricChip({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-1 p-2.5 rounded-xl bg-gray-50 dark:bg-white/[0.04] border border-gray-100 dark:border-white/5">
      <div className="flex items-center gap-1">{icon}<span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide">{label}</span></div>
      <span className="text-xs font-bold text-gray-800 dark:text-gray-200 leading-snug">{value}</span>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function Recommendations({ recommendations }: RecommendationsProps) {
  const sorted = [...recommendations].sort((a, b) => {
    const order: Record<RecommendationPriority, number> = { HIGH: 0, MEDIUM: 1, LOW: 2 };
    return order[a.priority] - order[b.priority];
  });

  const totalImpact = recommendations.reduce((s, r) => s + r.estimatedScoreImprovement, 0);

  return (
    <section className="space-y-5">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Financial Recommendations
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Prioritised actions to improve your financial health score
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/50">
            <Zap className="w-3 h-3" />{sorted.length} Actions
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
            <ArrowUp className="w-3 h-3" />+{totalImpact} pts potential
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {sorted.map((rec) => (
          <RecommendationCard key={rec.id} rec={rec} />
        ))}
      </div>
    </section>
  );
}
