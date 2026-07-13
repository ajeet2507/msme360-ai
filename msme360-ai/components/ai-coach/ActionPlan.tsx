"use client";

import React from "react";
import {
  CheckCircle2,
  Calendar,
  MapPin,
  TrendingUp,
  CreditCard,
  Circle,
} from "lucide-react";
import type { ActionWeek, RoadmapMilestone, ActionTask } from "@/types/ai-coach";

interface ActionPlanProps {
  actionWeeks: ActionWeek[];
  roadmapMilestones: RoadmapMilestone[];
}

// ─── Week Color Map ───────────────────────────────────────────────────────────

const WEEK_COLORS = [
  {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-900/50",
    header: "bg-blue-600",
    badge: "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400",
    dot: "bg-blue-500",
  },
  {
    bg: "bg-indigo-50 dark:bg-indigo-950/30",
    border: "border-indigo-200 dark:border-indigo-900/50",
    header: "bg-indigo-600",
    badge: "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-400",
    dot: "bg-indigo-500",
  },
  {
    bg: "bg-violet-50 dark:bg-violet-950/30",
    border: "border-violet-200 dark:border-violet-900/50",
    header: "bg-violet-600",
    badge: "bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-400",
    dot: "bg-violet-500",
  },
  {
    bg: "bg-purple-50 dark:bg-purple-950/30",
    border: "border-purple-200 dark:border-purple-900/50",
    header: "bg-purple-600",
    badge: "bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-400",
    dot: "bg-purple-500",
  },
];

// ─── Week Card ────────────────────────────────────────────────────────────────

function WeekCard({ week }: { week: ActionWeek }) {
  const color = WEEK_COLORS[(week.week - 1) % WEEK_COLORS.length];

  return (
    <div className={`flex flex-col rounded-2xl border ${color.border} ${color.bg} overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200`}>
      {/* Header */}
      <div className={`${color.header} px-5 py-3 flex items-center justify-between`}>
        <div>
          <p className="text-white text-xs font-semibold opacity-80 uppercase tracking-wider">
            Week {week.week}
          </p>
          <p className="text-white font-bold text-sm leading-tight">{week.label}</p>
        </div>
        <span className="text-white/60 text-xs font-medium">{week.focus}</span>
      </div>

      {/* Tasks */}
      <div className="p-5 space-y-3 flex-1">
        {week.tasks.map((t: ActionTask, idx: number) => (
          <div key={idx} className="flex items-start gap-3">
            <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${color.dot}`} />
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-snug">{t.task}</p>
          </div>
        ))}
      </div>

      {/* Footer badge */}
      <div className="px-5 pb-4">
        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${color.badge}`}>
          <Calendar className="w-3 h-3" />
          {week.tasks.length} action items
        </span>
      </div>
    </div>
  );
}

// ─── Roadmap Milestone ────────────────────────────────────────────────────────

const MILESTONE_COLORS: Record<string, { line: string; dot: string; bg: string; border: string; badge: string }> = {
  blue: {
    line: "bg-blue-300 dark:bg-blue-700",
    dot: "bg-blue-500 border-blue-200 dark:border-blue-800",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-900/40",
    badge: "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400",
  },
  indigo: {
    line: "bg-indigo-300 dark:bg-indigo-700",
    dot: "bg-indigo-500 border-indigo-200 dark:border-indigo-800",
    bg: "bg-indigo-50 dark:bg-indigo-950/30",
    border: "border-indigo-200 dark:border-indigo-900/40",
    badge: "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-400",
  },
  violet: {
    line: "bg-violet-300 dark:bg-violet-700",
    dot: "bg-violet-500 border-violet-200 dark:border-violet-800",
    bg: "bg-violet-50 dark:bg-violet-950/30",
    border: "border-violet-200 dark:border-violet-900/40",
    badge: "bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-400",
  },
};

function RoadmapCard({
  milestone,
  isLast,
}: {
  milestone: RoadmapMilestone;
  isLast: boolean;
}) {
  const c = MILESTONE_COLORS[milestone.color] ?? MILESTONE_COLORS["blue"];

  return (
    <div className="flex gap-5">
      {/* Timeline line + dot */}
      <div className="flex flex-col items-center shrink-0">
        <div className={`w-4 h-4 rounded-full border-2 ${c.dot} shadow-sm mt-1`} />
        {!isLast && <div className={`w-0.5 flex-1 mt-2 ${c.line}`} />}
      </div>

      {/* Content card */}
      <div className={`flex-1 mb-6 p-5 rounded-2xl border ${c.border} ${c.bg} hover:shadow-md hover:-translate-y-0.5 transition-all duration-200`}>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${c.badge} mb-2 inline-block`}>
              {milestone.month}
            </span>
            <h4 className="font-bold text-gray-900 dark:text-gray-100 text-sm">{milestone.title}</h4>
          </div>
          <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-1" />
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
          {milestone.description}
        </p>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 p-3 rounded-xl bg-white/60 dark:bg-white/5 border border-white/40 dark:border-white/10">
            <TrendingUp className="w-4 h-4 text-indigo-500 shrink-0" />
            <div>
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Expected Score</p>
              <p className="text-sm font-black text-gray-900 dark:text-gray-100">{milestone.expectedScore}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-xl bg-white/60 dark:bg-white/5 border border-white/40 dark:border-white/10">
            <CreditCard className="w-4 h-4 text-emerald-500 shrink-0" />
            <div>
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Loan Status</p>
              <p className="text-sm font-black text-gray-900 dark:text-gray-100">{milestone.expectedLoanEligibility}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function ActionPlan({ actionWeeks, roadmapMilestones }: ActionPlanProps) {
  return (
    <div className="space-y-10">
      {/* ── 30-Day Action Plan ── */}
      <section className="space-y-4">
        <div className="flex items-start gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">30-Day Action Plan</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              Week-by-week tasks to start seeing measurable improvement
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {actionWeeks.map((week) => (
            <WeekCard key={week.week} week={week} />
          ))}
        </div>
      </section>

      {/* ── 90-Day Roadmap ── */}
      <section className="space-y-4">
        <div className="flex items-start gap-2">
          <Circle className="w-5 h-5 text-violet-500 mt-0.5 shrink-0" />
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">90-Day Growth Roadmap</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              Strategic milestones tracking your score and loan eligibility progression
            </p>
          </div>
        </div>

        <div className="max-w-2xl">
          {roadmapMilestones.map((m, idx) => (
            <RoadmapCard
              key={m.month}
              milestone={m}
              isLast={idx === roadmapMilestones.length - 1}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
