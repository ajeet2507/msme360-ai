"use client"

import * as React from "react"
import { FileText, IndianRupee, ShieldAlert, Activity } from "lucide-react"
import { SummaryCard, HealthScoreCard } from "@/components/dashboard/SummaryCard"
import { ChartCard } from "@/components/charts/ChartCard"
import { RiskCard } from "@/components/dashboard/RiskCard"
import { AIInsightCard } from "@/components/dashboard/AIInsightCard"
import { QuickActions } from "@/components/dashboard/QuickActions"
import { LoanRecommendationCard } from "@/components/dashboard/LoanRecommendationCard"
import { LoanEngine } from "@/lib/loan-engine"

import { getDashboardData } from "@/lib/dashboard-data"

export default function DashboardPage() {
  const data = getDashboardData();
  const { summary, riskData, aiInsights } = data;

  const loanRecommendation = React.useMemo(() => {
    return LoanEngine.evaluate({
      overallScore: summary.financialScore.score,
      gstCompliance: 85,
      revenueScore: 78,
      cashFlowScore: 82,
      upiScore: 90,
      epfoStability: 95,
      riskLevel: summary.riskLevel.level === "Low" ? "Low Risk" : summary.riskLevel.level === "Medium" ? "Medium Risk" : "High Risk",
      monthlyRevenue: 1500000
    });
  }, [summary]);

  return (
    <div className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
      {/* ─── SECTION 1: Summary Cards ────────────────────────────────────────── */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <HealthScoreCard
          score={summary.financialScore.score}
          band={summary.financialScore.band}
          delta={summary.financialScore.delta}
        />
        <SummaryCard
          title="Loan Eligibility"
          value={summary.loanEligibility.status}
          subtitle={summary.loanEligibility.subtitle}
          badge={{ label: summary.loanEligibility.status === "Eligible" ? "Pre-approved" : "Not Eligible", variant: summary.loanEligibility.status === "Eligible" ? "success" : "destructive" }}
          icon={FileText}
          accent="emerald"
        />
        <SummaryCard
          title="Monthly Revenue"
          value={summary.revenue.value}
          subtitle={summary.revenue.subtitle}
          trend={summary.revenue.trend}
          icon={IndianRupee}
          accent="indigo"
        />
        <SummaryCard
          title="Risk Level"
          value={summary.riskLevel.level}
          subtitle={summary.riskLevel.subtitle}
          badge={{ label: "Monitor", variant: summary.riskLevel.level === "Low" ? "success" : summary.riskLevel.level === "Medium" ? "warning" : "destructive" }}
          icon={ShieldAlert}
          accent="amber"
        />
      </div>

      {/* ─── SECTION 2: Charts ──────────────────────────────────────────────── */}
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
        <ChartCard
          title="Compliance Radar"
          description="Performance across 5 key dimensions"
          chartType="radar"
          badge="Updated Today"
          className="h-[350px]"
        />
        <ChartCard
          title="Revenue vs Expenses"
          description="Monthly cash flow analysis"
          chartType="bar"
          badge="Last 6 Months"
          className="h-[350px]"
        />
      </div>

      {/* ─── SECTION 3 & 4: Risk Analysis & AI Insights ─────────────────────── */}
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
         <RiskCard 
           level={riskData.level} 
           score={riskData.score} 
           topRisks={riskData.topRisks}
           className="min-h-[300px]" 
         />
         <AIInsightCard 
           className="min-h-[300px]" 
         />
      </div>

      {/* ─── SECTION 5: Loan Recommendations ────────────────────────────────── */}
      <div className="grid gap-4 grid-cols-1">
         <LoanRecommendationCard recommendation={loanRecommendation} />
      </div>

      {/* ─── SECTION 6: Quick Actions ───────────────────────────────────────── */}
      <div className="grid gap-4 grid-cols-1">
         <QuickActions />
      </div>

    </div>
  )
}
