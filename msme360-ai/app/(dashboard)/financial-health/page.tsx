"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Download, ArrowLeft, Building2, Calendar, FileText, Tag } from "lucide-react";
import { 
  HealthScoreCard, 
  MetricCard, 
  StrengthCard, 
  RiskCard, 
  RecommendationCard, 
  SummaryCard 
} from "@/components/financial-health";

export default function FinancialHealthPage() {
  const router = useRouter();

  // Mock Data
  const businessInfo = {
    name: "Acme Corp Private Limited",
    type: "Manufacturing",
    gstNumber: "27AADCA2230M1Z2",
    assessmentDate: "Oct 15, 2023"
  };

  const metrics = [
    { title: "GST Compliance", score: 95, status: "Excellent" },
    { title: "Cash Flow", score: 82, status: "Good" },
    { title: "Revenue Growth", score: 78, status: "Good" },
    { title: "Digital Transactions", score: 88, status: "Excellent" },
    { title: "Employee Stability", score: 65, status: "Needs Work" }
  ];

  const strengths = [
    "Strong GST Compliance",
    "Stable Revenue",
    "Healthy Cash Flow",
    "Good Digital Transactions"
  ];

  const risks = [
    "Vendor Dependency",
    "Seasonal Revenue",
    "Employee Attrition",
    "Cash Reserve"
  ];

  const recommendations = [
    "Improve digital transactions",
    "Maintain GST filing consistency",
    "Reduce vendor dependency",
    "Increase working capital reserve"
  ];

  return (
    <div className="container mx-auto py-8 max-w-6xl space-y-10">
      
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Financial Health Card</h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 mt-1">
            Comprehensive overview of your business&apos;s financial health and eligibility.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => router.push("/dashboard")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            <Download className="w-4 h-4 mr-2" />
            Download Health Card
          </Button>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Business Info & Breakdown */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section 1: Business Information */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Business Information</h2>
            <Card className="border-slate-200">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="space-y-1">
                    <div className="flex items-center text-slate-500 mb-1">
                      <Building2 className="w-4 h-4 mr-2" />
                      <span className="text-xs uppercase font-semibold">Business Name</span>
                    </div>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{businessInfo.name}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center text-slate-500 mb-1">
                      <Tag className="w-4 h-4 mr-2" />
                      <span className="text-xs uppercase font-semibold">Business Type</span>
                    </div>
                    <p className="font-medium text-slate-900 dark:text-slate-100">{businessInfo.type}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center text-slate-500 mb-1">
                      <FileText className="w-4 h-4 mr-2" />
                      <span className="text-xs uppercase font-semibold">GST Number</span>
                    </div>
                    <p className="font-medium text-slate-900 dark:text-slate-100">{businessInfo.gstNumber}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center text-slate-500 mb-1">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="text-xs uppercase font-semibold">Assessment Date</span>
                    </div>
                    <p className="font-medium text-slate-900 dark:text-slate-100">{businessInfo.assessmentDate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          <Separator />

          {/* Section 3: Score Breakdown */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Score Breakdown</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {metrics.map((metric, idx) => (
                <MetricCard 
                  key={idx}
                  title={metric.title}
                  score={metric.score}
                  status={metric.status}
                />
              ))}
            </div>
          </section>

          <Separator />

          {/* Section 4 & 5: Strengths and Risks */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-green-700 dark:text-green-500">Key Strengths</h2>
              <div className="space-y-3">
                {strengths.map((str, idx) => (
                  <StrengthCard key={idx} title={str} />
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-amber-700 dark:text-amber-500">Risk Factors</h2>
              <div className="space-y-3">
                {risks.map((risk, idx) => (
                  <RiskCard key={idx} title={risk} />
                ))}
              </div>
            </div>
          </section>

          <Separator />

          {/* Section 6: Recommendations */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">AI Recommendations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recommendations.map((rec, idx) => (
                <RecommendationCard key={idx} title={rec} />
              ))}
            </div>
          </section>

        </div>

        {/* Right Column: Overall Health Score & Summary */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Section 2: Overall Health Score */}
          <section className="h-[400px]">
            <HealthScoreCard 
              score={82} 
              grade="A+" 
              riskLevel="Low Risk" 
              eligibility="Pre-approved up to ₹50L" 
            />
          </section>

          {/* Section 7: Assessment Summary */}
          <section>
            <SummaryCard 
              grade="A+" 
              status="Verified & Active" 
              date={businessInfo.assessmentDate} 
              generator="MSME360 AI Engine" 
            />
          </section>
        </div>
      </div>
    </div>
  );
}
