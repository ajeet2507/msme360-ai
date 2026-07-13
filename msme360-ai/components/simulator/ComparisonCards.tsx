"use client";

import React from "react";
import type { SimulationResult } from "@/types/simulation";
import { ArrowRight, TrendingUp, TrendingDown, Minus, ShieldCheck, Banknote } from "lucide-react";

interface ComparisonCardsProps {
  result: SimulationResult;
}

export function ComparisonCards({ result }: ComparisonCardsProps) {
  const { currentMetrics, simulatedMetrics } = result;

  const currentScore = currentMetrics.healthResult.overallScore;
  const simScore = simulatedMetrics.healthResult.overallScore;
  const scoreDelta = simScore - currentScore;

  const currentRisk = currentMetrics.healthResult.riskLevel;
  const simRisk = simulatedMetrics.healthResult.riskLevel;
  const riskChanged = currentRisk !== simRisk;

  const currentLoan = currentMetrics.loanResult.estimatedAmount;
  const simLoan = simulatedMetrics.loanResult.estimatedAmount;
  const loanDelta = simLoan - currentLoan;

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Score Card */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <div className={`p-2 rounded-xl ${scoreDelta > 0 ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : scoreDelta < 0 ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"}`}>
            {scoreDelta > 0 ? <TrendingUp className="w-5 h-5" /> : scoreDelta < 0 ? <TrendingDown className="w-5 h-5" /> : <Minus className="w-5 h-5" />}
          </div>
          <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm">Health Score Impact</h3>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="text-center">
            <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mb-1">Current</p>
            <p className="text-2xl font-black text-gray-400 dark:text-gray-600">{currentScore}</p>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-300 dark:text-gray-700" />
          <div className="text-center">
            <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mb-1">Projected</p>
            <p className={`text-3xl font-black ${scoreDelta > 0 ? "text-emerald-500" : scoreDelta < 0 ? "text-red-500" : "text-gray-900 dark:text-white"}`}>
              {simScore}
            </p>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-white/5 text-center">
          <p className={`text-sm font-bold ${scoreDelta > 0 ? "text-emerald-600 dark:text-emerald-400" : scoreDelta < 0 ? "text-red-600 dark:text-red-400" : "text-gray-500"}`}>
            {scoreDelta > 0 ? `+${scoreDelta} Score Improvement` : scoreDelta < 0 ? `${scoreDelta} Score Decline` : "No Change in Score"}
          </p>
        </div>
      </div>

      {/* Risk Card */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm">Risk Level Shift</h3>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="text-center">
            <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mb-1">Current</p>
            <p className="text-lg font-bold text-gray-400 dark:text-gray-600">{currentRisk}</p>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-300 dark:text-gray-700" />
          <div className="text-center">
            <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mb-1">Projected</p>
            <p className={`text-xl font-bold ${riskChanged && scoreDelta > 0 ? "text-emerald-500" : riskChanged && scoreDelta < 0 ? "text-red-500" : "text-gray-900 dark:text-white"}`}>
              {simRisk}
            </p>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-white/5 text-center flex items-center justify-center">
          <p className={`text-sm font-bold ${riskChanged ? (scoreDelta > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400") : "text-gray-500"}`}>
            {riskChanged ? `${currentRisk} → ${simRisk}` : "Risk Remains Stable"}
          </p>
        </div>
      </div>

      {/* Loan Card */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <div className={`p-2 rounded-xl ${loanDelta > 0 ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : loanDelta < 0 ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" : "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400"}`}>
            <Banknote className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm">Credit Eligibility</h3>
        </div>
        <div className="flex flex-col items-center justify-center mt-2 space-y-1">
          <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Estimated Limit</p>
          <div className="flex items-baseline gap-2">
            <p className={`text-2xl sm:text-3xl font-black ${loanDelta > 0 ? "text-emerald-500" : loanDelta < 0 ? "text-red-500" : "text-indigo-600 dark:text-indigo-400"}`}>
              {formatCurrency(simLoan)}
            </p>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-white/5 text-center">
          <p className={`text-sm font-bold ${loanDelta > 0 ? "text-emerald-600 dark:text-emerald-400" : loanDelta < 0 ? "text-red-600 dark:text-red-400" : "text-gray-500"}`}>
            {loanDelta > 0 ? `+${formatCurrency(loanDelta)} Increase` : loanDelta < 0 ? `${formatCurrency(loanDelta)} Decrease` : "No Change in Limit"}
          </p>
        </div>
      </div>

    </div>
  );
}
