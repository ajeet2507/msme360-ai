"use client";

import React, { useState } from "react";
import { 
  FileText, 
  X, 
  Download, 
  Printer,
  Copy,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  BrainCircuit,
  Building2,
  Calendar,
  Loader2
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import toast from "react-hot-toast";

interface LoanReadinessReportProps {
  financialContext: any;
  isOpen: boolean;
  onClose: () => void;
}

export function LoanReadinessReport({ financialContext, isOpen, onClose }: LoanReadinessReportProps) {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<any>(null);

  const generateReport = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/ai-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(financialContext)
      });
      
      if (!response.ok) throw new Error("Failed to generate report");
      
      const data = await response.json();
      setReport(data);
    } catch (error) {
      toast.error("Unable to generate report at this time.");
      onClose();
    } finally {
      setLoading(false);
    }
  };

  // Generate on mount when opened
  React.useEffect(() => {
    if (isOpen && !report && !loading) {
      generateReport();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePrint = () => window.print();
  
  const handleExportPDF = () => {
    toast.success("PDF Export will be available in the next release.");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-gray-900 w-full h-full sm:h-[95vh] sm:w-[95vw] sm:max-w-6xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-gray-900/50 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-sm">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 leading-tight">
                Loan Readiness Report
              </h2>
              <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-500 dark:text-gray-400 font-medium">
                <Building2 className="w-3.5 h-3.5" />
                <span>{financialContext?.businessName}</span>
                <span>•</span>
                <Calendar className="w-3.5 h-3.5" />
                <span>{financialContext?.assessmentDate}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handlePrint} className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 dark:bg-gray-800 dark:border-white/10 dark:text-gray-200 dark:hover:bg-gray-700 transition-colors">
              <Printer className="w-4 h-4" /> Print
            </button>
            <button onClick={handleExportPDF} className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-colors">
              <Download className="w-4 h-4" /> Export PDF
            </button>
            <button onClick={onClose} className="p-2 ml-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950 p-6 sm:p-10 print:bg-white print:p-0">
          
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center space-y-6">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-200 dark:border-indigo-900/50 rounded-full animate-spin border-t-indigo-600" />
                <BrainCircuit className="w-6 h-6 text-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Generating Comprehensive Report</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Analyzing your financial profile with Gemini...</p>
              </div>
            </div>
          ) : report ? (
            <div className="max-w-4xl mx-auto space-y-8 print:space-y-6 bg-white dark:bg-gray-900 p-8 sm:p-12 rounded-3xl shadow-sm border border-gray-200 dark:border-white/5 print:shadow-none print:border-none">
              
              {/* Report Header */}
              <div className="text-center space-y-4 pb-8 border-b border-gray-100 dark:border-white/5">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg mb-2">
                  <BrainCircuit className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-gray-100 tracking-tight">
                  Financial Health Assessment
                </h1>
                <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                  An AI-generated analysis of {financialContext?.businessName}'s credit readiness and growth potential.
                </p>
                
                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
                  <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5">
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Score</p>
                    <p className="text-2xl font-black text-gray-900 dark:text-white">{financialContext?.overallScore}/100</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5">
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Risk Level</p>
                    <p className="text-lg font-black text-gray-900 dark:text-white">{financialContext?.riskLevel}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5">
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Loan Status</p>
                    <p className="text-lg font-black text-indigo-600 dark:text-indigo-400">{financialContext?.loanEligibility}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5">
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Date</p>
                    <p className="text-lg font-black text-gray-900 dark:text-white">{financialContext?.assessmentDate}</p>
                  </div>
                </div>
              </div>

              {/* Sections */}
              <div className="space-y-10">
                
                <section>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-indigo-500" /> Executive Summary
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                    {report.executiveSummary}
                  </p>
                </section>

                <div className="grid sm:grid-cols-2 gap-8">
                  <section>
                    <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" /> Core Strengths
                    </h3>
                    <ul className="space-y-3">
                      {report.strengths?.map((s: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                          <span className="leading-snug">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-bold text-amber-700 dark:text-amber-400 mb-4 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5" /> Areas for Improvement
                    </h3>
                    <ul className="space-y-3">
                      {report.weaknesses?.map((w: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                          <span className="leading-snug">{w}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                <section className="p-6 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30">
                  <h3 className="text-lg font-bold text-indigo-900 dark:text-indigo-300 mb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-indigo-500" /> Loan Recommendation
                  </h3>
                  <p className="text-indigo-800 dark:text-indigo-200 leading-relaxed font-medium">
                    {report.loanRecommendation}
                  </p>
                  <div className="mt-4 pt-4 border-t border-indigo-200 dark:border-indigo-800/50">
                    <p className="text-sm font-bold text-indigo-900 dark:text-indigo-400 mb-2">Risk Assessment</p>
                    <p className="text-sm text-indigo-700 dark:text-indigo-300 leading-relaxed">
                      {report.riskExplanation}
                    </p>
                  </div>
                </section>

                <div className="grid sm:grid-cols-2 gap-8">
                  <section>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">30-Day Action Plan</h3>
                    <div className="space-y-3">
                      {report.thirtyDayPlan?.map((item: string, i: number) => (
                        <div key={i} className="flex gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5">
                          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 text-xs font-bold shrink-0">
                            {i+1}
                          </div>
                          <p className="text-sm text-gray-700 dark:text-gray-300 pt-0.5">{item}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                  <section>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">90-Day Growth Plan</h3>
                    <div className="space-y-3">
                      {report.ninetyDayPlan?.map((item: string, i: number) => (
                        <div key={i} className="flex gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5">
                          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400 text-xs font-bold shrink-0">
                            {i+1}
                          </div>
                          <p className="text-sm text-gray-700 dark:text-gray-300 pt-0.5">{item}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

              </div>

              {/* Footer / Disclaimer */}
              <div className="mt-12 pt-6 border-t border-gray-200 dark:border-white/10 text-center">
                <p className="text-xs text-gray-400 dark:text-gray-500 max-w-xl mx-auto">
                  Disclaimer: Recommendations are AI-generated estimates based on the available financial information. This report is for informational purposes only and does not guarantee loan approval or credit readiness.
                </p>
              </div>

            </div>
          ) : null}

        </div>
      </div>
    </div>
  );
}
