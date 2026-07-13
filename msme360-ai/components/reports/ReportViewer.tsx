"use client";

import React from "react";
import {
  X, Printer, Copy, Download, Share2, CheckCircle2,
  TrendingUp, TrendingDown, AlertTriangle, BrainCircuit,
  Loader2, Building2, Calendar, BarChart3, FileText,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend, Tooltip } from "recharts";
import type { FinancialReport } from "@/types/report";
import { ReportService } from "@/lib/report-service";
import toast from "react-hot-toast";

interface ReportViewerProps {
  report: FinancialReport;
  isLoadingAI: boolean;
  onClose: () => void;
}

function ScoreRing({ score, band }: { score: number; band: string }) {
  const pct = score;
  const color =
    score >= 80 ? "#10b981" : score >= 60 ? "#3b82f6" : score >= 40 ? "#f59e0b" : "#ef4444";
  const circumference = 2 * Math.PI * 33;
  return (
    <div className="relative w-24 h-24 shrink-0">
      <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
        <circle cx="40" cy="40" r="33" fill="none" strokeWidth="7" className="stroke-gray-200 dark:stroke-gray-700" />
        <circle
          cx="40" cy="40" r="33" fill="none" strokeWidth="7" strokeLinecap="round"
          stroke={color}
          strokeDasharray={`${(pct / 100) * circumference} ${circumference}`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-black text-gray-900 dark:text-white">{score}</span>
        <span className="text-[9px] text-gray-500">/100</span>
      </div>
    </div>
  );
}

function Section({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-base font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
        <Icon className="w-5 h-5 text-indigo-500 shrink-0" />
        {title}
      </h2>
      {children}
    </section>
  );
}

export function ReportViewer({ report, isLoadingAI, onClose }: ReportViewerProps) {
  const [copied, setCopied] = React.useState(false);
  const ai = report.aiInsights;

  const radarData = [
    { metric: "GST", score: report.healthResult.breakdown.gst, fullMark: 100 },
    { metric: "Cash Flow", score: report.healthResult.breakdown.cashFlow, fullMark: 100 },
    { metric: "Revenue", score: report.healthResult.breakdown.revenue, fullMark: 100 },
    { metric: "UPI", score: report.healthResult.breakdown.upi, fullMark: 100 },
    { metric: "EPFO", score: report.healthResult.breakdown.epfo, fullMark: 100 },
  ];

  const typeBadge = ReportService.getTypeBadgeConfig(report.type);

  const handleCopy = () => {
    const text = `${report.name}\nScore: ${report.healthResult.overallScore}\nRisk: ${report.healthResult.riskLevel}\nLoan: ${report.healthResult.loanEligibility}\n${ai?.executiveSummary ?? ""}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="Report Viewer"
      data-testid="report-viewer-dialog"
    >
      <div className="bg-white dark:bg-gray-900 w-full h-full sm:w-[95vw] sm:h-[95vh] sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-gray-800/50">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-gray-900 dark:text-gray-100 text-sm truncate">{report.name} <span className="text-gray-400 font-normal">v{report.version}</span></p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${typeBadge.color}`}>{typeBadge.label}</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 flex items-center gap-1">
                  <Building2 className="w-3 h-3" /> {report.businessName}
                </span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {report.assessmentDate}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 ml-4">
            <button
              onClick={() => window.print()}
              data-testid="report-viewer-print-btn"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Print
            </button>
            <button
              onClick={handleCopy}
              data-testid="report-viewer-copy-btn"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              onClick={() => toast.success("PDF Export coming soon!")}
              data-testid="report-viewer-export-pdf-btn"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <Download className="w-3.5 h-3.5" /> Export PDF
            </button>
            <button
              onClick={() => toast.success("Share functionality coming soon!")}
              data-testid="report-viewer-share-btn"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm"
            >
              <Share2 className="w-3.5 h-3.5" /> Share
            </button>
            <button
              onClick={onClose}
              aria-label="Close report"
              data-testid="report-viewer-close-btn"
              className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950 p-6 sm:p-10">
          <div className="max-w-4xl mx-auto space-y-10">

            {/* Assessment Overview */}
            <Section title="Assessment Overview" icon={BarChart3}>
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6">
                <ScoreRing score={report.healthResult.overallScore} band={report.healthResult.riskLevel} />
                <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    { label: "Risk Level", value: report.healthResult.riskLevel },
                    { label: "Loan Eligibility", value: report.healthResult.loanEligibility },
                    { label: "Est. Credit Limit", value: ReportService.formatCurrency(report.loanResult.estimatedAmount) },
                    { label: "Approval Probability", value: report.loanResult.approvalProbability },
                    { label: "Confidence Score", value: `${report.loanResult.confidenceScore}%` },
                    { label: "Generated By", value: report.generatedBy },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">{label}</p>
                      <p className="font-bold text-sm text-gray-900 dark:text-gray-100 mt-0.5">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Section>

            {/* Financial Breakdown Chart */}
            <Section title="Financial Dimension Analysis" icon={BarChart3}>
              <div
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-2xl p-6 h-72"
                data-testid="report-viewer-radar-chart"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                    <PolarGrid strokeOpacity={0.2} />
                    <PolarAngleAxis dataKey="metric" tick={{ fill: "#6b7280", fontSize: 12, fontWeight: 600 }} />
                    <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
                    <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 24px rgba(0,0,0,.12)" }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {Object.entries(report.healthResult.breakdown).map(([key, val]) => (
                  <div key={key} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-xl p-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 capitalize">{key.replace(/([A-Z])/g, " $1")}</p>
                    <p className={`text-xl font-black mt-1 ${ReportService.getScoreColor(val as number)}`}>{val as number}</p>
                  </div>
                ))}
              </div>
            </Section>

            {/* AI Insights */}
            {isLoadingAI ? (
              <div className="flex flex-col items-center justify-center py-16 space-y-4">
                <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Generating AI insights with Gemini...</p>
              </div>
            ) : ai ? (
              <>
                {/* Executive Summary */}
                <Section title="Executive Summary" icon={FileText}>
                  <div className="bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 rounded-2xl p-6">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{ai.executiveSummary}</p>
                  </div>
                </Section>

                {/* Strengths & Weaknesses */}
                <Section title="Strengths & Weaknesses" icon={TrendingUp}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> Strengths
                      </h3>
                      <ul className="space-y-2">
                        {ai.strengths.map((s, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-amber-700 dark:text-amber-400 mb-3 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4" /> Weaknesses
                      </h3>
                      <ul className="space-y-2">
                        {ai.weaknesses.map((w, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                            {w}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Section>

                {/* Loan Recommendation */}
                <Section title="Loan Recommendation" icon={TrendingUp}>
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-2xl p-6">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">{ai.loanRecommendation}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 italic">{ai.riskExplanation}</p>
                  </div>
                </Section>

                {/* AI Recommendations */}
                <Section title="AI Recommendations" icon={BrainCircuit}>
                  <div className="space-y-3">
                    {ai.financialRecommendations.map((rec, i) => (
                      <div key={i} className="flex gap-3 p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-xl">
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 text-xs font-bold shrink-0">{i + 1}</div>
                        <p className="text-sm text-gray-700 dark:text-gray-300">{rec}</p>
                      </div>
                    ))}
                  </div>
                </Section>

                {/* 30-Day & 90-Day */}
                <Section title="Action Plan" icon={Calendar}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3">30-Day Plan</h3>
                      <div className="space-y-2">
                        {ai.thirtyDayPlan.map((item, i) => (
                          <div key={i} className="flex gap-2 p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-xl">
                            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold shrink-0">{i + 1}</span>
                            <p className="text-xs text-gray-700 dark:text-gray-300">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3">90-Day Roadmap</h3>
                      <div className="space-y-2">
                        {ai.ninetyDayPlan.map((item, i) => (
                          <div key={i} className="flex gap-2 p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-xl">
                            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400 text-[10px] font-bold shrink-0">{i + 1}</span>
                            <p className="text-xs text-gray-700 dark:text-gray-300">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Section>
              </>
            ) : null}

            {/* Disclaimer */}
            <div className="pt-6 border-t border-gray-200 dark:border-white/10 text-center">
              <p className="text-[11px] text-gray-400 dark:text-gray-500 max-w-xl mx-auto italic">
                Recommendations are AI-generated estimates based on the available financial information. This report is for informational purposes only and does not guarantee loan approval or business outcomes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
