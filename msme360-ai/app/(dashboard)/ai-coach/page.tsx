"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { BrainCircuit, ArrowRight, Sparkles } from "lucide-react";

import { buildAiCoachData } from "@/lib/ai-coach-data";
import { ExecutiveSummary } from "@/components/ai-coach/ExecutiveSummary";
import { StrengthWeakness } from "@/components/ai-coach/StrengthWeakness";
import { Recommendations } from "@/components/ai-coach/Recommendations";
import { LoanAdvisor } from "@/components/ai-coach/LoanAdvisor";
import { BusinessImpact } from "@/components/ai-coach/BusinessImpact";
import { ActionPlan } from "@/components/ai-coach/ActionPlan";

// ─── Section Divider ─────────────────────────────────────────────────────────

function SectionDivider() {
  return (
    <div className="flex items-center gap-4 py-2">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-white/10 to-transparent" />
      <Sparkles className="w-3.5 h-3.5 text-gray-300 dark:text-white/20" />
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-white/10 to-transparent" />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AiCoachPage() {
  const router = useRouter();

  // All business logic and data derivation happens here, not in components.
  const data = buildAiCoachData();

  return (
    <div className="min-h-full">
      {/* Page Header */}
      <div className="border-b border-gray-200 dark:border-white/10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-md">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 dark:text-gray-100 leading-tight">
                AI Financial Coach
              </h1>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                Powered by Gemini · Mehta Traders
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live Analysis
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto space-y-8">

        {/* ── Section 1: Executive Summary ── */}
        <ExecutiveSummary data={data.executiveSummary} />

        <SectionDivider />

        {/* ── Section 2: Strengths & Weaknesses ── */}
        <StrengthWeakness
          strengths={data.strengths}
          weaknesses={data.weaknesses}
        />

        <SectionDivider />

        {/* ── Section 3: Financial Recommendations ── */}
        <Recommendations recommendations={data.recommendations} />

        <SectionDivider />

        {/* ── Section 4: Loan Advisor ── */}
        <LoanAdvisor loanResult={data.loanAdvisor} />

        <SectionDivider />

        {/* ── Section 5: Business Impact ── */}
        <BusinessImpact data={data.businessImpact} />

        <SectionDivider />

        {/* ── Section 6 + 7: 30-Day Action Plan + 90-Day Roadmap ── */}
        <ActionPlan
          actionWeeks={data.actionWeeks}
          roadmapMilestones={data.roadmapMilestones}
        />

        {/* ── Continue to AI Chat Button ── */}
        <div className="pt-6 pb-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900/60">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg">
                <BrainCircuit className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900 dark:text-gray-100">
                  Ready to go deeper?
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Ask your AI Coach any specific financial question
                </p>
              </div>
            </div>
            <button
              onClick={() => router.push("/ai-coach/chat")}
              data-testid="ai-coach-chat-cta-btn"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-sm text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              }}
            >
              Continue to AI Chat
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
