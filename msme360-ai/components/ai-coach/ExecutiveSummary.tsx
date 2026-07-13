"use client";

import React, { useEffect, useRef } from "react";
import {
  TrendingUp,
  Shield,
  CreditCard,
  Sparkles,
  Calendar,
  Award,
  Building2,
} from "lucide-react";
import type { ExecutiveSummary as ExecutiveSummaryData } from "@/types/ai-coach";

interface ExecutiveSummaryProps {
  data: ExecutiveSummaryData;
}

// ─── Animated Score Gauge ─────────────────────────────────────────────────────

function AnimatedScoreGauge({
  score,
  color,
  grade,
  band,
}: {
  score: number;
  color: string;
  grade: string;
  band: string;
}) {
  const radius       = 58;
  const strokeWidth  = 11;
  const circumference = 2 * Math.PI * radius;
  const progress     = (score / 100) * circumference;
  const gap          = circumference - progress;
  const circleRef    = useRef<SVGCircleElement>(null);

  // Animate on mount
  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    el.style.strokeDasharray = `0 ${circumference}`;
    el.style.transition = "none";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transition = "stroke-dasharray 1.4s cubic-bezier(0.34, 1.56, 0.64, 1)";
        el.style.strokeDasharray = `${progress} ${gap}`;
      });
    });
  }, [score, circumference, progress, gap]);

  return (
    <div className="relative flex flex-col items-center gap-3 shrink-0">
      <div className="relative" style={{ width: 148, height: 148 }}>
        <svg width="148" height="148" viewBox="0 0 148 148" className="-rotate-90">
          {/* Track */}
          <circle
            cx="74" cy="74" r={radius}
            fill="none" stroke="rgba(255,255,255,0.08)"
            strokeWidth={strokeWidth}
          />
          {/* Glow circle (thicker, blurred behind) */}
          <circle
            cx="74" cy="74" r={radius}
            fill="none" stroke={color}
            strokeWidth={strokeWidth + 4}
            strokeDasharray={`${progress} ${gap}`}
            strokeLinecap="round"
            opacity="0.2"
            style={{ filter: `blur(6px)` }}
          />
          {/* Main progress arc */}
          <circle
            ref={circleRef}
            cx="74" cy="74" r={radius}
            fill="none" stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`0 ${circumference}`}
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[40px] font-black text-white leading-none tracking-tight">
            {score}
          </span>
          <span className="text-[11px] text-white/50 font-semibold mt-0.5">/ 100</span>
        </div>
      </div>

      {/* Grade badge */}
      <div className="flex flex-col items-center gap-1">
        <span
          className="text-xl font-black px-3 py-0.5 rounded-xl"
          style={{ color, background: `${color}20` }}
        >
          Grade {grade}
        </span>
        <span className="text-white/50 text-xs font-medium">{band} Financial Health</span>
      </div>
    </div>
  );
}

// ─── Info Pill ────────────────────────────────────────────────────────────────

interface InfoPillProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  iconColor: string;
}

function InfoPill({ icon, label, value, iconColor }: InfoPillProps) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-white/[0.07] border border-white/[0.12] hover:bg-white/[0.12] transition-all duration-200 backdrop-blur-sm cursor-default">
      <span className={`shrink-0 ${iconColor}`}>{icon}</span>
      <div className="flex flex-col leading-tight min-w-0">
        <span className="text-[10px] text-white/40 font-semibold uppercase tracking-widest">
          {label}
        </span>
        <span className="text-sm font-bold text-white truncate">{value}</span>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function ExecutiveSummary({ data }: ExecutiveSummaryProps) {
  const riskIconColor =
    data.riskLevel === "Low" || data.riskLevel === "Excellent" || data.riskLevel === "Good"
      ? "text-emerald-400"
      : data.riskLevel === "Medium"
      ? "text-amber-400"
      : "text-red-400";

  const loanIconColor =
    data.loanEligibility === "Eligible"       ? "text-emerald-400"
    : data.loanEligibility === "Review Required" ? "text-amber-400"
    : "text-red-400";

  return (
    <section
      className="relative overflow-hidden rounded-3xl p-[1.5px]"
      style={{
        background:
          "linear-gradient(135deg, rgba(99,102,241,0.7) 0%, rgba(139,92,246,0.5) 40%, rgba(59,130,246,0.7) 100%)",
      }}
    >
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          background:
            "linear-gradient(140deg, rgba(10,10,28,0.98) 0%, rgba(18,14,40,0.99) 50%, rgba(8,12,28,1) 100%)",
        }}
      >
        {/* Decorative orbs */}
        <div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #818cf8, #6366f1)" }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full opacity-10 blur-2xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #38bdf8, #06b6d4)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-[0.04] blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #a78bfa, #c084fc)" }}
        />

        <div className="relative z-10 p-7 lg:p-10">
          {/* Top bar: business name + date */}
          <div className="flex items-center justify-between mb-7 flex-wrap gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-white/10 border border-white/15">
                <Building2 className="w-4 h-4 text-white/70" />
              </div>
              <div>
                <p className="text-[10px] text-white/40 font-semibold uppercase tracking-widest">
                  Business
                </p>
                <p className="text-sm font-bold text-white leading-tight">{data.businessName}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-white/40 text-xs font-medium">
                <Calendar className="w-3.5 h-3.5" />
                <span>Assessed {data.assessmentDate}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-xs font-bold">Live Report</span>
              </div>
            </div>
          </div>

          {/* Main row */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
            {/* Score gauge */}
            <AnimatedScoreGauge
              score={data.overallScore}
              color={data.scoreColor}
              grade={data.financialGrade}
              band={data.scoreBand}
            />

            {/* Content */}
            <div className="flex-1 space-y-5 min-w-0">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                  <span className="text-violet-400 text-[10px] font-bold uppercase tracking-[0.15em]">
                    AI Executive Summary — Powered by Gemini
                  </span>
                </div>
                <h2 className="text-2xl lg:text-[28px] font-black text-white leading-snug">
                  Financial Intelligence Report
                </h2>
              </div>

              <p className="text-white/65 text-sm lg:text-[15px] leading-relaxed max-w-2xl">
                {data.aiSummary}
              </p>

              {/* Metric pills */}
              <div className="flex flex-wrap gap-2.5">
                <InfoPill
                  icon={<TrendingUp className="w-4 h-4" />}
                  label="Financial Score"
                  value={`${data.overallScore} / 100`}
                  iconColor="text-blue-400"
                />
                <InfoPill
                  icon={<Shield className="w-4 h-4" />}
                  label="Risk Level"
                  value={data.riskLevel}
                  iconColor={riskIconColor}
                />
                <InfoPill
                  icon={<CreditCard className="w-4 h-4" />}
                  label="Loan Status"
                  value={data.loanEligibility}
                  iconColor={loanIconColor}
                />
                <InfoPill
                  icon={<Award className="w-4 h-4" />}
                  label="Financial Grade"
                  value={`Grade ${data.financialGrade}`}
                  iconColor="text-violet-400"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
