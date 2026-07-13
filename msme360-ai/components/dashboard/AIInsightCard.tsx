"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { Sparkles, Brain, AlertCircle, ArrowRight, Loader2, RefreshCcw, CheckCircle2, TrendingUp, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface AIInsightsData {
  executiveSummary: string;
  strengths: string[];
  weaknesses: string[];
  riskExplanation: string;
  financialRecommendations: string[];
  loanRecommendation: string;
  thirtyDayPlan: string[];
  ninetyDayPlan: string[];
}

export function AIInsightCard({ className }: { className?: string }) {
  const [data, setData] = useState<AIInsightsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInsights = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Build a realistic payload using the existing dashboard data structure
      const payload = {
        overallScore: 82,
        gst: { onTimeFilingRatio: 0.9, itcUtilizationRatio: 0.8 },
        cashFlow: { operatingCashFlowMargin: 0.15, debtServiceCoverageRatio: 1.5 },
        revenue: { yoyGrowthRate: 0.12, netProfitMargin: 0.08 },
        upi: { monthlyTransactionVolume: 1500000, creditToDebitRatio: 1.2 },
        epfo: { onTimePaymentRatio: 1, employeeRetentionRate: 0.9 },
        riskLevel: "Low",
        loanEligibility: "Eligible"
      };

      const response = await fetch("/api/ai-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Failed to fetch insights");
      }

      const result = await response.json();
      setData(result);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  return (
    <Card className={cn("flex flex-col border-slate-200 dark:border-slate-800", className)}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-md">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">AI Financial Assessment</CardTitle>
              <p className="text-xs text-slate-500 mt-0.5">Powered by Google Gemini</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 gap-1 border-indigo-200 dark:border-indigo-800">
            <Sparkles className="h-3 w-3" />
            AI Gen
          </Badge>
        </div>
      </CardHeader>
      
      <Separator />

      <CardContent className="flex-1 overflow-y-auto max-h-[400px] p-0">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-48 space-y-4">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
            <p className="text-sm text-slate-500">Generating bespoke financial insights...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-48 space-y-4 text-center px-4">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            <Button variant="outline" size="sm" onClick={fetchInsights}>
              <RefreshCcw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          </div>
        ) : data ? (
          <div className="p-6 space-y-6">
            
            {/* Executive Summary */}
            <div className="space-y-2">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Executive Summary</h4>
              <p className="text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                {data.executiveSummary}
              </p>
            </div>
            
            {/* Loan Recommendation Highlight */}
            <div className="bg-emerald-50 border border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-900/30 rounded-lg p-4 flex gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-400">Loan Recommendation</h4>
                <p className="text-sm text-emerald-700 dark:text-emerald-500 mt-1">{data.loanRecommendation}</p>
              </div>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="text-sm font-semibold flex items-center text-green-700 dark:text-green-500">
                  <TrendingUp className="h-4 w-4 mr-1" /> Key Strengths
                </h4>
                <ul className="space-y-2">
                  {data.strengths.map((s, i) => (
                    <li key={i} className="text-xs flex items-start">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500 mt-1.5 mr-2 flex-shrink-0" />
                      <span className="text-slate-600 dark:text-slate-300">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-semibold flex items-center text-amber-700 dark:text-amber-500">
                  <AlertTriangle className="h-4 w-4 mr-1" /> Areas for Improvement
                </h4>
                <ul className="space-y-2">
                  {data.weaknesses.map((w, i) => (
                    <li key={i} className="text-xs flex items-start">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 mr-2 flex-shrink-0" />
                      <span className="text-slate-600 dark:text-slate-300">{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Recommendations & Plans */}
            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Action Plan</h4>
              <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-4 space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase text-blue-600">30-Day Focus</span>
                  <ul className="mt-2 space-y-1">
                    {data.thirtyDayPlan.map((p, i) => (
                      <li key={i} className="text-xs text-slate-600 dark:text-slate-400">• {p}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-indigo-600">90-Day Outlook</span>
                  <ul className="mt-2 space-y-1">
                    {data.ninetyDayPlan.map((p, i) => (
                      <li key={i} className="text-xs text-slate-600 dark:text-slate-400">• {p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            
          </div>
        ) : null}
      </CardContent>

      <Separator />

      <CardFooter className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-b-xl">
        <Button variant="ghost" size="sm" className="w-full text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-900/30 justify-between">
          <span>View Full Assessment History</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
