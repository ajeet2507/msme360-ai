"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2, X, FileBarChart2, Loader2, ExternalLink,
  FlaskConical, RefreshCw, Clock, TrendingUp, Banknote,
} from "lucide-react";
import type { FinancialReport } from "@/types/report";
import { ReportService } from "@/lib/report-service";

interface SimulationReportDialogProps {
  report: FinancialReport;
  isGeneratingAI: boolean;
  onClose: () => void;
  onGenerateAnother: () => void;
}

export function SimulationReportDialog({
  report,
  isGeneratingAI,
  onClose,
  onGenerateAnother,
}: SimulationReportDialogProps) {
  const router = useRouter();

  const handleViewReport = () => {
    router.push(`/reports?reportId=${report.id}`);
  };

  const score = report.healthResult.overallScore;
  const scoreColor =
    score >= 80 ? "text-emerald-500" : score >= 60 ? "text-blue-500" : score >= 40 ? "text-amber-500" : "text-red-500";

  const generationTime = new Date(report.generatedAt).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Simulation Report Generated"
      data-testid="simulation-report-dialog"
    >
      <div className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">

        {/* Header */}
        <div className="relative bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 px-6 py-8 text-white overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-12 translate-x-12" />
          <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 translate-y-8 -translate-x-8" />

          <div className="relative z-10 flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center backdrop-blur-sm border border-white/20 shadow-lg">
                <CheckCircle2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-1">
                  Simulation Report Generated
                </p>
                <h2 className="text-xl font-black text-white leading-tight">
                  {report.name}
                </h2>
                {report.scenarioName && (
                  <p className="text-indigo-200 text-sm mt-1 flex items-center gap-1.5">
                    <FlaskConical className="w-3.5 h-3.5" />
                    Scenario: {report.scenarioName}
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close dialog"
              data-testid="simulation-report-dialog-close-btn"
              className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Metadata Cards */}
        <div className="grid grid-cols-2 gap-3 p-6 pb-3">
          <div className="bg-gray-50 dark:bg-gray-800/60 rounded-2xl p-4 border border-gray-100 dark:border-white/5">
            <div className="flex items-center gap-2 mb-2">
              <FileBarChart2 className="w-4 h-4 text-indigo-500" />
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Version
              </p>
            </div>
            <p className="text-lg font-black text-gray-900 dark:text-gray-100">
              v{report.version}
            </p>
            <p className="text-[10px] text-gray-400 mt-0.5">{report.type}</p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800/60 rounded-2xl p-4 border border-gray-100 dark:border-white/5">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-indigo-500" />
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Generated At
              </p>
            </div>
            <p className="text-lg font-black text-gray-900 dark:text-gray-100">
              {generationTime}
            </p>
            <p className="text-[10px] text-gray-400 mt-0.5">{report.assessmentDate}</p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800/60 rounded-2xl p-4 border border-gray-100 dark:border-white/5">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-indigo-500" />
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Health Score
              </p>
            </div>
            <p className={`text-2xl font-black ${scoreColor}`}>
              {score}
              <span className="text-sm font-normal text-gray-400">/100</span>
            </p>
            <p className="text-[10px] text-gray-400 mt-0.5">{report.healthResult.riskLevel}</p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800/60 rounded-2xl p-4 border border-gray-100 dark:border-white/5">
            <div className="flex items-center gap-2 mb-2">
              <Banknote className="w-4 h-4 text-indigo-500" />
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Loan Eligibility
              </p>
            </div>
            <p className="text-sm font-black text-gray-900 dark:text-gray-100 leading-tight">
              {report.healthResult.loanEligibility}
            </p>
            <p className="text-[10px] text-gray-400 mt-0.5">
              {ReportService.formatCurrency(report.loanResult.estimatedAmount)}
            </p>
          </div>
        </div>

        {/* AI Insights Status */}
        {isGeneratingAI && (
          <div className="mx-6 mb-3 flex items-center gap-3 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/30 rounded-2xl px-4 py-3">
            <Loader2 className="w-4 h-4 text-indigo-500 animate-spin shrink-0" />
            <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
              AI insights are being generated in the background...
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="px-6 pb-6 pt-3 flex flex-col gap-3">
          <button
            onClick={handleViewReport}
            data-testid="simulation-report-view-btn"
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-all duration-200 shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30 active:scale-95"
          >
            <ExternalLink className="w-4 h-4" />
            View Report
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onClose}
              data-testid="simulation-report-continue-btn"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold text-sm transition-all duration-200 active:scale-95"
            >
              <FlaskConical className="w-4 h-4" />
              Continue Simulation
            </button>
            <button
              onClick={onGenerateAnother}
              data-testid="simulation-report-generate-another-btn"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold text-sm transition-all duration-200 active:scale-95"
            >
              <RefreshCw className="w-4 h-4" />
              Generate Another
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
