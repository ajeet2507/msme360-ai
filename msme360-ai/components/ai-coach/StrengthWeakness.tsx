"use client";

import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  FileText,
  Banknote,
  BarChart3,
  Smartphone,
  Briefcase,
  ArrowUp,
  ArrowDown,
  Minus,
  Target,
} from "lucide-react";
import type { BusinessStrength, BusinessWeakness, DimensionIcon } from "@/types/ai-coach";

interface StrengthWeaknessProps {
  strengths: BusinessStrength[];
  weaknesses: BusinessWeakness[];
}

// ─── Icon Map ─────────────────────────────────────────────────────────────────

const ICON_MAP: Record<DimensionIcon, React.ReactNode> = {
  gst:      <FileText className="w-5 h-5" />,
  cashflow: <Banknote className="w-5 h-5" />,
  revenue:  <BarChart3 className="w-5 h-5" />,
  upi:      <Smartphone className="w-5 h-5" />,
  epfo:     <Briefcase className="w-5 h-5" />,
};

// ─── Delta Badge ──────────────────────────────────────────────────────────────

function DeltaBadge({ delta }: { delta: number }) {
  if (delta === 0) {
    return (
      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 px-1.5 py-0.5 rounded-full bg-gray-100 dark:bg-white/5">
        <Minus className="w-2.5 h-2.5" />0
      </span>
    );
  }
  return delta > 0 ? (
    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30">
      <ArrowUp className="w-2.5 h-2.5" />+{delta}
    </span>
  ) : (
    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-red-600 dark:text-red-400 px-1.5 py-0.5 rounded-full bg-red-50 dark:bg-red-900/30">
      <ArrowDown className="w-2.5 h-2.5" />{delta}
    </span>
  );
}

// ─── Score Bar ────────────────────────────────────────────────────────────────

function ScoreBar({ score, barClass }: { score: number; barClass: string }) {
  return (
    <div className="w-full h-2 rounded-full bg-gray-100 dark:bg-white/10 overflow-hidden">
      <div
        className={`h-full rounded-full ${barClass} transition-all duration-700 ease-out`}
        style={{ width: `${score}%` }}
      />
    </div>
  );
}

// ─── Strength Card ────────────────────────────────────────────────────────────

function StrengthCard({ item }: { item: BusinessStrength }) {
  return (
    <div className="group flex flex-col gap-4 p-5 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 bg-white dark:bg-emerald-950/10 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform duration-200 shrink-0">
            {ICON_MAP[item.icon]}
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-900 dark:text-gray-100">{item.label}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3 h-3" />Strength
              </span>
              <DeltaBadge delta={item.delta} />
            </div>
          </div>
        </div>
        <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 shrink-0">
          {item.score}
        </span>
      </div>

      <ScoreBar score={item.score} barClass="bg-emerald-500" />

      {/* Insights */}
      <div className="space-y-1.5">
        <p className="text-xs text-gray-700 dark:text-gray-300 font-medium leading-relaxed">
          {item.primaryInsight}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed">
          {item.secondaryInsight}
        </p>
      </div>

      <span className="self-start inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
        <CheckCircle2 className="w-3 h-3" />Performing Well
      </span>
    </div>
  );
}

// ─── Weakness Card ────────────────────────────────────────────────────────────

function WeaknessCard({ item }: { item: BusinessWeakness }) {
  const isHigh = item.score < 50;

  const palette = isHigh
    ? {
        border:     "border-red-100 dark:border-red-900/40",
        bg:         "bg-white dark:bg-red-950/10",
        iconBg:     "bg-red-100 dark:bg-red-900/40",
        iconText:   "text-red-600 dark:text-red-400",
        scoreText:  "text-red-600 dark:text-red-400",
        barClass:   "bg-red-500",
        badgeBg:    "bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800/50",
        targetBg:   "bg-red-50/60 dark:bg-red-950/20",
      }
    : {
        border:     "border-amber-100 dark:border-amber-900/40",
        bg:         "bg-white dark:bg-amber-950/10",
        iconBg:     "bg-amber-100 dark:bg-amber-900/40",
        iconText:   "text-amber-600 dark:text-amber-400",
        scoreText:  "text-amber-600 dark:text-amber-400",
        barClass:   "bg-amber-400",
        badgeBg:    "bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/50",
        targetBg:   "bg-amber-50/60 dark:bg-amber-950/20",
      };

  const gapToTarget = item.targetScore - item.score;

  return (
    <div className={`group flex flex-col gap-4 p-5 rounded-2xl border ${palette.border} ${palette.bg} hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200`}>
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`flex items-center justify-center w-10 h-10 rounded-xl ${palette.iconBg} ${palette.iconText} group-hover:scale-105 transition-transform duration-200 shrink-0`}>
            {ICON_MAP[item.icon]}
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-900 dark:text-gray-100">{item.label}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`inline-flex items-center gap-1 text-xs font-bold ${palette.iconText}`}>
                <AlertTriangle className="w-3 h-3" />Needs Work
              </span>
              <DeltaBadge delta={item.delta} />
            </div>
          </div>
        </div>
        <span className={`text-2xl font-black shrink-0 ${palette.scoreText}`}>{item.score}</span>
      </div>

      <ScoreBar score={item.score} barClass={palette.barClass} />

      {/* Insights */}
      <div className="space-y-1.5">
        <p className="text-xs text-gray-700 dark:text-gray-300 font-medium leading-relaxed">
          {item.primaryInsight}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed">
          {item.secondaryInsight}
        </p>
      </div>

      {/* Target progress */}
      <div className={`flex items-center gap-2 p-2.5 rounded-xl ${palette.targetBg}`}>
        <Target className={`w-3.5 h-3.5 shrink-0 ${palette.iconText}`} />
        <p className="text-xs text-gray-600 dark:text-gray-400">
          <span className="font-semibold">Target: {item.targetScore}</span>
          {" "}— {gapToTarget > 0 ? `+${gapToTarget} pts needed` : "Target achieved!"}
        </p>
      </div>

      <span className={`self-start inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${palette.badgeBg}`}>
        <AlertTriangle className="w-3 h-3" />Improvement Opportunity
      </span>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function StrengthWeakness({ strengths, weaknesses }: StrengthWeaknessProps) {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Strengths &amp; Weaknesses
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          AI-derived performance analysis across your key financial dimensions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths column */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              Top Strengths
            </span>
          </div>
          {strengths.map((item) => (
            <StrengthCard key={item.key} item={item} />
          ))}
        </div>

        {/* Weaknesses column */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              Areas to Improve
            </span>
          </div>
          {weaknesses.map((item) => (
            <WeaknessCard key={item.key} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
