/**
 * AI Coach Data Service – lib/ai-coach-data.ts
 *
 * Single source of truth for all AI Coach UI data.
 * Responsibilities:
 *   1. Load dashboard data   → getDashboardData()
 *   2. Load score breakdown  → financial-report.json
 *   3. Load AI insights      → financial-dashboard.json
 *   4. Load recommendations  → financial-report.json
 *   5. Invoke Loan Engine    → LoanEngine.evaluate()
 *   6. Derive all UI props   → typed AICoachData object
 *
 * NO UI logic. NO JSX. NO duplicated calculations.
 * Compatible with Phase 3 Chat (FinancialContext export).
 */

import { getDashboardData } from "@/lib/dashboard-data";
import { LoanEngine } from "@/lib/loan-engine";
import financialReport from "@/data/financial-report.json";

import type {
  AICoachData,
  ExecutiveSummary,
  FinancialContext,
  FinancialGrade,
  ScoreBand,
  BusinessStrength,
  BusinessWeakness,
  DimensionIcon,
  FinancialRecommendation,
  RecommendationPriority,
  LoanAdvisorData,
  BusinessImpact,
  ImprovementMetric,
  ActionWeek,
  ActionTask,
  WeekStatus,
  RoadmapMilestone,
} from "@/types/ai-coach";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getScoreBand(score: number): ScoreBand {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Good";
  if (score >= 40) return "Fair";
  return "Poor";
}

function getFinancialGrade(score: number): FinancialGrade {
  if (score >= 90) return "A+";
  if (score >= 80) return "A";
  if (score >= 72) return "B+";
  if (score >= 60) return "B";
  if (score >= 50) return "C+";
  if (score >= 40) return "C";
  return "D";
}

function getScoreColor(score: number): string {
  if (score >= 80) return "#10b981"; // emerald
  if (score >= 60) return "#3b82f6"; // blue
  if (score >= 40) return "#f59e0b"; // amber
  return "#ef4444";                  // red
}

function formatAmount(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000)   return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000)     return `₹${(amount / 1000).toFixed(0)}K`;
  return `₹${amount}`;
}

/** Parse the revenue string from dashboard ("₹12.4L") to raw INR */
function parseRevenueToINR(value: string): number {
  const match = value.match(/([\d.]+)\s*([LCKk])?/);
  if (!match) return 0;
  const num = parseFloat(match[1]);
  const unit = match[2]?.toUpperCase();
  if (unit === "L") return num * 100000;
  if (unit === "C") return num * 10000000;
  if (unit === "K") return num * 1000;
  return num;
}

const DIMENSION_ICON_MAP: Record<string, DimensionIcon> = {
  gst_compliance:  "gst",
  cash_flow:       "cashflow",
  profitability:   "revenue",
  epfo_compliance: "epfo",
  upi_activity:    "upi",
};

const CATEGORY_LABEL_MAP: Record<string, string> = {
  gst_compliance:  "GST Compliance",
  cash_flow:       "Cash Flow",
  profitability:   "Revenue & Profitability",
  epfo_compliance: "EPFO & Payroll",
  upi_activity:    "UPI & Digital Payments",
  overall:         "Overall Health",
};

// ─── Section Builders ─────────────────────────────────────────────────────────

function buildExecutiveSummary(
  overallScore: number,
  riskLevel: string,
  loanEligibility: string,
  aiSummary: string,
  assessmentDate: string,
): ExecutiveSummary {
  const scoreBand    = getScoreBand(overallScore);
  const grade        = getFinancialGrade(overallScore);
  const scoreColor   = getScoreColor(overallScore);

  return {
    businessName:     "Mehta Traders",
    overallScore,
    scoreBand,
    financialGrade:   grade,
    riskLevel,
    loanEligibility,
    aiSummary,
    assessmentDate,
    scoreColor,
  };
}

function buildFinancialContext(
  executiveSummary: ExecutiveSummary,
  gstScore: number,
  cashFlowScore: number,
  revenueScore: number,
  upiScore: number,
  epfoScore: number,
): FinancialContext {
  return {
    businessName:   executiveSummary.businessName,
    overallScore:   executiveSummary.overallScore,
    scoreBand:      executiveSummary.scoreBand,
    financialGrade: executiveSummary.financialGrade,
    riskLevel:      executiveSummary.riskLevel,
    loanEligibility: executiveSummary.loanEligibility,
    assessmentDate: executiveSummary.assessmentDate,
    gstScore,
    cashFlowScore,
    revenueScore,
    upiScore,
    epfoScore,
  };
}

function buildStrengthsWeaknesses(
  dimensions: typeof financialReport.breakdown.dimensions,
): { strengths: BusinessStrength[]; weaknesses: BusinessWeakness[] } {
  const byScore = [...dimensions].sort((a, b) => b.score - a.score);
  const bottom  = [...dimensions].sort((a, b) => a.score - b.score);

  const strengths: BusinessStrength[] = byScore.slice(0, 2).map((d) => ({
    key:              d.key,
    label:            d.label,
    score:            d.score,
    primaryInsight:   d.insights[0] ?? "Performing above benchmark.",
    secondaryInsight: d.insights[1] ?? `Score improved by ${d.delta ?? 0} points.`,
    icon:             DIMENSION_ICON_MAP[d.key] ?? "gst",
    delta:            d.delta ?? 0,
  }));

  const weaknesses: BusinessWeakness[] = bottom.slice(0, 3).map((d) => ({
    key:              d.key,
    label:            d.label,
    score:            d.score,
    primaryInsight:   d.insights[0] ?? "Needs improvement.",
    secondaryInsight: d.insights[1] ?? "Focus here for the highest score gain.",
    icon:             DIMENSION_ICON_MAP[d.key] ?? "gst",
    delta:            d.delta ?? 0,
    targetScore:      d.score < 60 ? 60 : 80,
  }));

  return { strengths, weaknesses };
}

function buildRecommendations(
  rawRecs: typeof financialReport.recommendations,
): FinancialRecommendation[] {
  const timelineMap: Record<string, string> = {
    HIGH:   "Immediate (0–15 days)",
    MEDIUM: "Short-term (15–45 days)",
    LOW:    "Planned (45–90 days)",
  };
  const businessImpactMap: Record<string, string> = {
    HIGH:   "Significant boost to credit score and loan eligibility",
    MEDIUM: "Moderate improvement in key financial health metrics",
    LOW:    "Incremental gains that support long-term stability",
  };
  const scoreImprovementMap: Record<string, number> = {
    HIGH: 7, MEDIUM: 4, LOW: 2,
  };

  return rawRecs.map((r) => ({
    id:                       r.id,
    title:                    r.title,
    description:              r.description,
    priority:                 r.priority as RecommendationPriority,
    estimatedImpact:          r.estimatedImpact,
    estimatedScoreImprovement: scoreImprovementMap[r.priority] ?? 2,
    category:                 r.category,
    categoryLabel:            CATEGORY_LABEL_MAP[r.category] ?? r.category,
    timeline:                 timelineMap[r.priority] ?? "Planned",
    businessImpact:           businessImpactMap[r.priority] ?? "Positive impact on financial health",
    status:                   "Pending" as const,
  }));
}

function buildLoanAdvisor(
  overallScore: number,
  gstScore: number,
  cashFlowScore: number,
  revenueScore: number,
  upiScore: number,
  epfoScore: number,
  riskLevel: string,
  monthlyRevenue: number,
): LoanAdvisorData {
  const result = LoanEngine.evaluate({
    overallScore,
    gstCompliance:  gstScore,
    revenueScore,
    cashFlowScore,
    upiScore,
    epfoStability:  epfoScore,
    riskLevel:      riskLevel === "High" ? "High Risk" : riskLevel,
    monthlyRevenue,
  });

  const topProduct = result.eligibleProducts[0];

  const nextSteps: string[] = result.approvalProbability === "High"
    ? [
        "Gather last 6 months bank statements & GST returns",
        "Submit pre-approved application via the MSME360 portal",
        "Schedule disbursement call with the lending partner",
      ]
    : result.approvalProbability === "Medium"
    ? [
        "Address the improvement areas listed above",
        "Re-run eligibility check after 30 days",
        "Prepare documents in advance to expedite approval",
      ]
    : [
        "Prioritise risk reduction actions in the 30-Day Plan",
        "Target a score of 65+ before re-applying",
        "Consult your CA for immediate compliance fixes",
      ];

  return {
    recommendedProductName:   topProduct?.name ?? "No Product Available",
    estimatedAmount:          result.estimatedAmount,
    estimatedAmountFormatted: formatAmount(result.estimatedAmount),
    approvalProbability:      result.approvalProbability,
    confidenceScore:          result.confidenceScore,
    reason:                   result.recommendationReason,
    requiredImprovements:     result.requiredImprovements,
    nextSteps,
    eligibleProducts:         result.eligibleProducts,
  };
}

function buildBusinessImpact(
  overallScore: number,
  loanAdvisor: LoanAdvisorData,
  riskLevel: string,
): BusinessImpact {
  const potentialScore = Math.min(100, overallScore + 14);
  const currentBand    = getScoreBand(overallScore);
  const potentialBand  = getScoreBand(potentialScore);
  const riskColor: "green" | "yellow" | "red" =
    riskLevel === "Low" || riskLevel === "Excellent" ? "green"
    : riskLevel === "Medium" ? "yellow"
    : "red";

  const improvementMetrics: ImprovementMetric[] = [
    {
      label:          "Financial Score",
      currentValue:   String(overallScore),
      projectedValue: String(potentialScore),
      unit:           "/ 100",
      deltaLabel:     `+${potentialScore - overallScore} pts`,
      isPositive:     true,
    },
    {
      label:          "Credit Limit",
      currentValue:   loanAdvisor.estimatedAmountFormatted,
      projectedValue: formatAmount(loanAdvisor.estimatedAmount * 1.5),
      unit:           "",
      deltaLabel:     "+50% unlock",
      isPositive:     true,
    },
    {
      label:          "Approval Probability",
      currentValue:   loanAdvisor.approvalProbability,
      projectedValue: "High",
      unit:           "",
      deltaLabel:     "after actions",
      isPositive:     loanAdvisor.approvalProbability !== "High",
    },
    {
      label:          "Business Risk",
      currentValue:   riskLevel,
      projectedValue: riskLevel === "Medium" ? "Low" : riskLevel,
      unit:           "",
      deltaLabel:     "after 90 days",
      isPositive:     true,
    },
  ];

  return {
    currentScore:          overallScore,
    potentialScore,
    currentBand,
    potentialBand,
    estimatedCreditLimit:  loanAdvisor.estimatedAmountFormatted,
    revenueGrowthPotential: "+18–25% over 12 months",
    riskReduction:         riskLevel === "Medium" ? "Medium → Low" : riskLevel === "Low" ? "Already Low" : "High → Medium",
    businessStability:     potentialScore >= 80 ? "High" : "Growing",
    futureLoanEligibility: "Eligible",
    businessRisk:          riskLevel,
    riskColor,
    improvementMetrics,
  };
}

function buildActionWeeks(overallScore: number): ActionWeek[] {
  const weekStatus = (week: number): WeekStatus => {
    // Dynamic: Week 1 = In Progress for scores below 75 (needs compliance work)
    if (week === 1 && overallScore < 75) return "In Progress";
    return "Upcoming";
  };

  const weeks: ActionWeek[] = [
    {
      week:   1,
      label:  "Compliance Foundation",
      goal:   "Resolve all GST and tax compliance gaps",
      focus:  "GST & Tax",
      tasks: [
        { task: "Set calendar reminders for GSTR-3B filing (20th monthly)",     priority: "high"   },
        { task: "Reconcile GSTR-3B data for the last 3 months",                 priority: "high"   },
        { task: "Identify and claim unclaimed ITC from vendor invoices",         priority: "medium" },
        { task: "Review pending PF challans and clear any outstanding amount",   priority: "medium" },
      ],
      expectedImprovement: "+4 to +6 score points",
      status:              weekStatus(1),
    },
    {
      week:   2,
      label:  "Cash Flow Optimization",
      goal:   "Reduce expense ratio and accelerate receivables",
      focus:  "Revenue & Payments",
      tasks: [
        { task: "Audit top 5 expense categories and cut 10% operational waste",  priority: "high"   },
        { task: "Follow up on receivables older than 30 days",                   priority: "high"   },
        { task: "Negotiate 15-day extended payment terms with top 3 vendors",    priority: "medium" },
        { task: "Set up automated payment reminders for customers",              priority: "low"    },
      ],
      expectedImprovement: "+3 to +5 score points",
      status:              weekStatus(2),
    },
    {
      week:   3,
      label:  "Digital Revenue Expansion",
      goal:   "Increase UPI transaction volume and merchant diversity",
      focus:  "UPI & Digital",
      tasks: [
        { task: "Activate UPI merchant QR code for all collection points",       priority: "high"   },
        { task: "Onboard minimum 2 new merchant/business relationships",         priority: "high"   },
        { task: "Analyse credit-to-debit ratio and build a seasonal cash buffer", priority: "medium" },
        { task: "Enable UPI AutoPay for recurring vendor payments",               priority: "low"    },
      ],
      expectedImprovement: "+2 to +4 score points",
      status:              weekStatus(3),
    },
    {
      week:   4,
      label:  "Loan Readiness Sprint",
      goal:   "Complete documentation and submit working capital application",
      focus:  "Credit Access",
      tasks: [
        { task: "Compile 6-month bank statements, GST returns, and EPFO records", priority: "high"   },
        { task: "Submit pre-approved working capital loan application",            priority: "high"   },
        { task: "Schedule review session with CA or financial advisor",            priority: "medium" },
        { task: "Set up a business credit monitoring alert",                       priority: "low"    },
      ],
      expectedImprovement: "Unlock loan eligibility",
      status:              weekStatus(4),
    },
  ];

  return weeks;
}

function buildRoadmapMilestones(
  overallScore: number,
  loanEligibility: string,
): RoadmapMilestone[] {
  return [
    {
      month:                  "Month 1",
      title:                  "Compliance & Foundation",
      description:            "Resolve GST filing gaps, maximise ITC utilisation, and ensure EPFO is fully current.",
      expectedScore:          overallScore + 5,
      expectedLoanEligibility: loanEligibility,
      businessOutcome:        "Reduced compliance penalties and improved creditor trust",
      color:                  "blue",
    },
    {
      month:                  "Month 2",
      title:                  "Cash Flow & Diversification",
      description:            "Reduce customer concentration, expand UPI merchant base, and cut operational waste.",
      expectedScore:          overallScore + 9,
      expectedLoanEligibility: overallScore + 9 >= 80 ? "Eligible" : "Review Required",
      businessOutcome:        "Stable revenue stream and improved lending confidence",
      color:                  "indigo",
    },
    {
      month:                  "Month 3",
      title:                  "Growth & Credit Access",
      description:            "Full loan eligibility unlocked, expanded credit limit, and revenue diversification complete.",
      expectedScore:          Math.min(100, overallScore + 14),
      expectedLoanEligibility: "Eligible",
      businessOutcome:        "Access to working capital for 18–25% projected revenue growth",
      color:                  "violet",
    },
  ];
}

// ─── Main Builder (single export consumed by page.tsx) ────────────────────────

export function buildAiCoachData(): AICoachData {
  const dashboard  = getDashboardData();
  const report     = financialReport;
  const score      = report.score;
  const dimensions = report.breakdown.dimensions;

  const overallScore    = score.overallScore;
  const riskLevel       = dashboard.summary.riskLevel.level;
  const loanEligibility = dashboard.summary.loanEligibility.status;
  const monthlyRevenue  = parseRevenueToINR(dashboard.summary.revenue.value);
  const assessmentDate  = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  }).format(new Date(report.createdAt));

  const executiveSummary = buildExecutiveSummary(
    overallScore,
    riskLevel,
    loanEligibility,
    report.aiSummary,
    assessmentDate,
  );

  const financialContext = buildFinancialContext(
    executiveSummary,
    score.gstComplianceScore,
    score.cashFlowScore,
    score.profitabilityScore,
    score.upiActivityScore,
    score.epfoComplianceScore,
  );

  const { strengths, weaknesses } = buildStrengthsWeaknesses(dimensions);

  const recommendations = buildRecommendations(report.recommendations ?? []);

  const loanAdvisor = buildLoanAdvisor(
    overallScore,
    score.gstComplianceScore,
    score.cashFlowScore,
    score.profitabilityScore,
    score.upiActivityScore,
    score.epfoComplianceScore,
    riskLevel,
    monthlyRevenue,
  );

  const businessImpact  = buildBusinessImpact(overallScore, loanAdvisor, riskLevel);
  const actionWeeks     = buildActionWeeks(overallScore);
  const roadmapMilestones = buildRoadmapMilestones(overallScore, loanEligibility);

  return {
    executiveSummary,
    financialContext,
    strengths,
    weaknesses,
    recommendations,
    loanAdvisor,
    businessImpact,
    actionWeeks,
    roadmapMilestones,
  };
}
