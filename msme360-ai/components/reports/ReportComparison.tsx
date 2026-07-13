"use client";

import React, { useState, useEffect } from "react";
import { X, GitCompare, ArrowRight, TrendingUp, TrendingDown, Minus, Loader2, BrainCircuit, FileText } from "lucide-react";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend, Tooltip } from "recharts";
import type { FinancialReport, ReportComparisonAIInsights } from "@/types/report";
import { ReportService } from "@/lib/report-service";
import toast from "react-hot-toast";

interface ReportComparisonProps {
  initialReports?: [FinancialReport, FinancialReport] | null;
  allReports: FinancialReport[];
  onClose: () => void;
}

export function ReportComparison({ initialReports, allReports, onClose }: ReportComparisonProps) {
  const activeReports = allReports.filter(r => !r.isArchived).sort((a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime());
  
  const [reportA, setReportA] = useState<FinancialReport | null>(initialReports?.[0] ?? null);
  const [reportB, setReportB] = useState<FinancialReport | null>(initialReports?.[1] ?? null);
  
  const [aiInsights, setAiInsights] = useState<ReportComparisonAIInsights | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  useEffect(() => {
    if (initialReports && initialReports[0] && !initialReports[1]) {
      const a = initialReports[0];
      setReportA(a);
      const candidates = activeReports.filter(r => r.type === a.type && r.businessId === a.businessId && r.id !== a.id);
      if (candidates.length > 0) {
        const sorted = candidates.sort((x, y) => y.version - x.version);
        const predecessor = sorted.find(r => r.version < a.version) || sorted[0];
        setReportB(predecessor);
      }
    }
  }, [initialReports, activeReports]);

  useEffect(() => {
    async function fetchAI() {
      if (!reportA || !reportB) return;
      setIsLoadingAI(true);
      try {
        const res = await fetch("/api/compare-reports", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reportA, reportB }),
        });
        if (!res.ok) throw new Error("Failed to fetch comparison");
        const data = await res.json();
        setAiInsights(data);
      } catch (e) {
        toast.error("Failed to generate AI comparison.");
      } finally {
        setIsLoadingAI(false);
      }
    }
    fetchAI();
  }, [reportA, reportB]);

  const radarData = reportA && reportB ? [
    { metric: "GST", A: reportA.healthResult.breakdown.gst, B: reportB.healthResult.breakdown.gst, fullMark: 100 },
    { metric: "Cash Flow", A: reportA.healthResult.breakdown.cashFlow, B: reportB.healthResult.breakdown.cashFlow, fullMark: 100 },
    { metric: "Revenue", A: reportA.healthResult.breakdown.revenue, B: reportB.healthResult.breakdown.revenue, fullMark: 100 },
    { metric: "UPI", A: reportA.healthResult.breakdown.upi, B: reportB.healthResult.breakdown.upi, fullMark: 100 },
    { metric: "EPFO", A: reportA.healthResult.breakdown.epfo, B: reportB.healthResult.breakdown.epfo, fullMark: 100 },
  ] : [];

  function MetricDiff({ label, valA, valB, format = (v: any) => v }: any) {
    const isNum = typeof valA === 'number' && typeof valB === 'number';
    const delta = isNum ? valB - valA : 0;
    
    let trendColor = "text-amber-500";
    let trendIcon = <Minus className="w-4 h-4 mr-1" />;
    let trendText = "Neutral";
    
    if (valA !== valB) {
      if (isNum) {
        if (delta > 0) {
          trendColor = "text-emerald-500";
          trendIcon = <TrendingUp className="w-4 h-4 mr-1" />;
          trendText = `Improved (+${format(delta).replace(/[^0-9.]/g, '')})`;
        } else if (delta < 0) {
          trendColor = "text-red-500";
          trendIcon = <TrendingDown className="w-4 h-4 mr-1" />;
          trendText = `Declined (${format(delta).replace(/[^0-9.-]/g, '')})`;
        }
      } else {
        // String comparison (e.g. Risk Level)
        trendColor = "text-indigo-500";
        trendIcon = <TrendingUp className="w-4 h-4 mr-1" />;
        trendText = "Changed";
      }
    }
    
    return (
      <div className="grid grid-cols-4 gap-4 p-4 items-center border-b border-gray-100 dark:border-white/5 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
        <span className="text-sm font-bold text-gray-500 dark:text-gray-400">{label}</span>
        <span className="font-semibold text-gray-900 dark:text-gray-100">{format(valA)}</span>
        <span className="font-semibold text-gray-900 dark:text-gray-100">{format(valB)}</span>
        <span className={`text-xs font-bold flex items-center ${trendColor}`}>
          {trendIcon} {trendText}
        </span>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="Report Comparison"
      data-testid="report-comparison-dialog"
    >
      <div className="bg-white dark:bg-gray-900 w-full max-w-6xl h-[95vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-6 py-5 border-b border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-gray-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
              <GitCompare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900 dark:text-gray-100">Report Comparison</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Select two reports to see side-by-side impact</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close comparison"
            data-testid="report-comparison-close-btn"
            className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selection & Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950 flex flex-col">
          
          {/* Selectors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-white/10 sticky top-0 z-10 shadow-sm">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Version A (Baseline)</label>
              <select
                value={reportA?.id || ""}
                onChange={(e) => setReportA(activeReports.find(r => r.id === e.target.value) || null)}
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm font-semibold text-gray-900 dark:text-white"
                data-testid="report-comparison-select-a"
                aria-label="Select baseline report"
              >
                <option value="">Select a report...</option>
                {activeReports.map(r => <option key={r.id} value={r.id}>{r.name} (v{r.version}) - {r.assessmentDate}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Version B (Target)</label>
              <select
                value={reportB?.id || ""}
                onChange={(e) => setReportB(activeReports.find(r => r.id === e.target.value) || null)}
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm font-semibold text-gray-900 dark:text-white"
                data-testid="report-comparison-select-b"
                aria-label="Select target report"
              >
                <option value="">Select a report...</option>
                {activeReports.map(r => <option key={r.id} value={r.id}>{r.name} (v{r.version}) - {r.assessmentDate}</option>)}
              </select>
            </div>
          </div>

          {!reportA || !reportB ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-500 p-10 text-center">
              <GitCompare className="w-16 h-16 text-gray-300 dark:text-gray-700 mb-6" />
              <p className="text-lg font-medium text-gray-400">Select two reports from the dropdowns above to compare them.</p>
            </div>
          ) : (
            <div className="p-6 md:p-8 space-y-10 max-w-6xl mx-auto w-full">
              
              {/* AI Executive Summary if available */}
              {aiInsights && (
                <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/30 rounded-3xl p-6 md:p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                    <BrainCircuit className="w-32 h-32 text-indigo-500" />
                  </div>
                  <div className="relative">
                    <h3 className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-3 flex items-center gap-2"><FileText className="w-4 h-4"/> Executive Summary</h3>
                    <p className="text-lg font-medium text-indigo-900 dark:text-indigo-100 leading-relaxed max-w-4xl">{aiInsights.executiveSummary}</p>
                  </div>
                </div>
              )}

              {/* Metric Difference Table */}
              <section>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-4 px-2">Metric Difference Table</h3>
                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden">
                  <div className="grid grid-cols-4 gap-4 px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-white/10">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Metric</span>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Version A</span>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Version B</span>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Difference</span>
                  </div>
                  <div className="flex flex-col">
                    <MetricDiff label="Financial Score" valA={reportA.healthResult.overallScore} valB={reportB.healthResult.overallScore} />
                    <MetricDiff label="Risk Level" valA={reportA.healthResult.riskLevel} valB={reportB.healthResult.riskLevel} />
                    <MetricDiff label="Loan Eligibility" valA={reportA.healthResult.loanEligibility} valB={reportB.healthResult.loanEligibility} />
                    <MetricDiff label="Est. Loan Amount" valA={reportA.loanResult.estimatedAmount} valB={reportB.loanResult.estimatedAmount} format={ReportService.formatCurrency} />
                    <MetricDiff label="Monthly Revenue" valA={reportA.monthlyRevenue} valB={reportB.monthlyRevenue} format={ReportService.formatCurrency} />
                    <MetricDiff label="Monthly Cash Flow" valA={reportA.monthlyCashFlow} valB={reportB.monthlyCashFlow} format={ReportService.formatCurrency} />
                    <MetricDiff label="GST Score" valA={reportA.healthResult.breakdown.gst} valB={reportB.healthResult.breakdown.gst} />
                    <MetricDiff label="UPI Score" valA={reportA.healthResult.breakdown.upi} valB={reportB.healthResult.breakdown.upi} />
                  </div>
                </div>
              </section>

              {/* Chart Comparison */}
              <section>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-4 px-2">Dimension Shift</h3>
                <div
                  className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-6 h-[400px]"
                  data-testid="comparison-radar-chart"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                      <PolarGrid strokeOpacity={0.2} />
                      <PolarAngleAxis dataKey="metric" tick={{ fill: "#6b7280", fontSize: 12, fontWeight: 600 }} />
                      <Radar name={`v${reportA.version} (A)`} dataKey="A" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.3} />
                      <Radar name={`v${reportB.version} (B)`} dataKey="B" stroke="#6366f1" fill="#6366f1" fillOpacity={0.5} />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Tooltip contentStyle={{ borderRadius: "16px", border: "none", boxShadow: "0 10px 40px -10px rgba(0,0,0,0.15)" }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </section>

              {/* AI Comprehensive Comparison */}
              <section>
                <div className="flex items-center gap-2 mb-4 px-2">
                  <BrainCircuit className="w-5 h-5 text-indigo-500" />
                  <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">AI Recommendation Difference</h3>
                </div>
                
                {isLoadingAI ? (
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-16 flex flex-col items-center justify-center space-y-4">
                    <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
                    <p className="text-sm font-medium text-gray-500">Analyzing metrics and generating AI comparison...</p>
                  </div>
                ) : aiInsights ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div className="bg-white dark:bg-gray-900 border border-emerald-100 dark:border-emerald-900/30 rounded-3xl p-6 md:p-8">
                        <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5"/> Key Improvements</h4>
                        <ul className="space-y-3">
                          {aiInsights.keyImprovements.map((s, i) => <li key={i} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-3 leading-relaxed"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"/>{s}</li>)}
                        </ul>
                      </div>
                      <div className="bg-white dark:bg-gray-900 border border-red-100 dark:border-red-900/30 rounded-3xl p-6 md:p-8">
                        <h4 className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider mb-4 flex items-center gap-2"><TrendingDown className="w-5 h-5"/> Regressions</h4>
                        <ul className="space-y-3">
                          {aiInsights.regressions.length === 0 || aiInsights.regressions[0] === "None" ? (
                            <li className="text-sm text-gray-500 italic">No significant regressions detected.</li>
                          ) : (
                            aiInsights.regressions.map((s, i) => <li key={i} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-3 leading-relaxed"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0"/>{s}</li>)
                          )}
                        </ul>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-6 md:p-8">
                        <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-4">Financial Changes Summary</h4>
                        <div className="space-y-3">
                          {aiInsights.financialChanges.map((r, i) => (
                            <p key={i} className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed border-b border-gray-100 dark:border-white/5 pb-3 last:border-0 last:pb-0">{r}</p>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-6 md:p-8">
                        <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-4">Top Recommendations</h4>
                        <div className="space-y-3">
                          {aiInsights.topRecommendations.map((r, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
                              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400 text-xs font-bold shrink-0">{i+1}</span>
                              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{r}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-indigo-600 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-violet-600 opacity-50" />
                      <div className="relative z-10">
                        <h4 className="text-xs font-bold text-indigo-200 uppercase tracking-wider mb-4">Future Growth Opportunities</h4>
                        <div className="grid sm:grid-cols-2 gap-4">
                          {aiInsights.futureGrowthOpportunities.map((r, i) => (
                            <div key={i} className="flex items-start gap-3 bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/10">
                              <span className="mt-1 flex items-center justify-center w-1.5 h-1.5 rounded-full bg-white shrink-0"/>
                              <p className="text-sm font-medium">{r}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
