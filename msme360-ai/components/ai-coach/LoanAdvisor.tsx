"use client";

import React from "react";
import {
  CreditCard,
  IndianRupee,
  CheckCircle,
  AlertCircle,
  Info,
  TrendingUp,
  Star,
  ChevronRight,
} from "lucide-react";
import type { LoanAdvisorData } from "@/types/ai-coach";

interface LoanAdvisorProps {
  loanResult: LoanAdvisorData;
}

// ─── Probability Badge ────────────────────────────────────────────────────────

function ApprovalBadge({ probability }: { probability: "High" | "Medium" | "Low" }) {
  const config = {
    High: {
      cls: "bg-emerald-500",
      glow: "shadow-emerald-500/40",
      icon: <CheckCircle className="w-4 h-4" />,
    },
    Medium: {
      cls: "bg-amber-500",
      glow: "shadow-amber-500/40",
      icon: <Info className="w-4 h-4" />,
    },
    Low: {
      cls: "bg-red-500",
      glow: "shadow-red-500/40",
      icon: <AlertCircle className="w-4 h-4" />,
    },
  };
  const c = config[probability];

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-white font-bold text-sm shadow-lg ${c.cls} ${c.glow}`}>
      {c.icon}
      {probability} Approval Probability
    </div>
  );
}

// ─── Confidence Ring ──────────────────────────────────────────────────────────

function ConfidenceRing({ score }: { score: number }) {
  const radius = 32;
  const circ = 2 * Math.PI * radius;
  const fill = (score / 100) * circ;
  const color = score >= 75 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444";

  return (
    <div className="relative flex items-center justify-center" style={{ width: 80, height: 80 }}>
      <svg width="80" height="80" viewBox="0 0 80 80" className="-rotate-90">
        <circle cx="40" cy="40" r={radius} fill="none" stroke="currentColor" strokeWidth="6" className="text-gray-100 dark:text-white/10" />
        <circle
          cx="40" cy="40" r={radius} fill="none"
          stroke={color} strokeWidth="6" strokeLinecap="round"
          strokeDasharray={`${fill} ${circ - fill}`}
          style={{ filter: `drop-shadow(0 0 4px ${color})` }}
        />
      </svg>
      <div className="absolute text-center">
        <span className="text-lg font-black text-gray-900 dark:text-gray-100">{score}</span>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function LoanAdvisor({ loanResult }: LoanAdvisorProps) {
  const topProduct = loanResult.eligibleProducts[0];
  const formattedAmount =
    loanResult.estimatedAmount > 0
      ? `₹${(loanResult.estimatedAmount / 100000).toFixed(1)}L`
      : "Not Available";

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Loan Advisor</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          AI-powered loan eligibility assessment based on your financial profile
        </p>
      </div>

      <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900/60 overflow-hidden shadow-sm">
        {/* Top gradient header */}
        <div
          className="p-6 lg:p-8"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.18 0.04 264) 0%, oklch(0.22 0.06 280) 100%)",
          }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" fill="currentColor" />
                <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">
                  Recommended Loan
                </span>
              </div>
              <h3 className="text-2xl font-black text-white">
                {topProduct ? topProduct.name : "No Product Available"}
              </h3>
              {topProduct && (
                <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
                  <span className="font-medium text-white/80">{topProduct.interestRateStr}</span>
                  <span className="text-white/30">•</span>
                  <span className="font-medium text-white/80">{topProduct.tenureStr}</span>
                </div>
              )}
              <ApprovalBadge probability={loanResult.approvalProbability} />
            </div>

            {/* Estimated Amount + Confidence */}
            <div className="flex items-center gap-6 shrink-0">
              {/* Amount */}
              <div className="text-center">
                <div className="flex items-center justify-center gap-1">
                  <IndianRupee className="w-5 h-5 text-emerald-400" />
                  <span className="text-3xl font-black text-white">{formattedAmount}</span>
                </div>
                <p className="text-xs text-white/40 mt-1">Estimated Amount</p>
              </div>

              {/* Confidence Ring */}
              <div className="text-center">
                <ConfidenceRing score={loanResult.confidenceScore} />
                <p className="text-xs text-white/40 mt-1">Confidence</p>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 lg:p-8 space-y-6">
          {/* Why Recommended */}
          <div className="flex gap-4 p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40">
            <CreditCard className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-indigo-800 dark:text-indigo-300 mb-1">
                Why This Product?
              </p>
              <p className="text-sm text-indigo-700 dark:text-indigo-400 leading-relaxed">
                {loanResult.reason}
              </p>
            </div>
          </div>

          {/* Other eligible products */}
          {loanResult.eligibleProducts.length > 1 && (
            <div>
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-violet-500" />
                Also Eligible For
              </p>
              <div className="flex flex-wrap gap-2">
                {loanResult.eligibleProducts.slice(1).map((p) => (
                  <span
                    key={p.id}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300"
                  >
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                    {p.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Next Improvements */}
          {loanResult.requiredImprovements.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                Next Improvements Required
              </p>
              <div className="space-y-2">
                {loanResult.requiredImprovements.map((imp, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30"
                  >
                    <ChevronRight className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                    <p className="text-sm text-amber-800 dark:text-amber-300">{imp}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
