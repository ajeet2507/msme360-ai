import { calculateOverallHealthScore } from "@/lib/score-engine";
import { LoanEngine } from "@/lib/loan-engine";
import financialReport from "@/data/financial-report.json";
import dashboardDataJson from "@/data/financial-dashboard.json";
import type { FinancialReport, ReportType, ReportAIInsights } from "@/types/report";
import { ReportService } from "@/lib/report-service";

const dashboard = dashboardDataJson as any;

function parseRevenue(value: string): number {
  const m = value.match(/([\d.]+)\s*([LCKk])?/);
  if (!m) return 0;
  const n = parseFloat(m[1]);
  const u = m[2]?.toUpperCase();
  if (u === "L") return n * 100000;
  if (u === "C") return n * 10000000;
  if (u === "K") return n * 1000;
  return n;
}

export interface GenerateReportParams {
  reportType: ReportType;
  businessData?: any;
  assessmentData?: any;
  simulationData?: {
    scenarioId: string;
    scenarioName: string;
    metrics: {
      healthResult: any;
      loanResult: any;
      inputs: any;
    };
  };
  aiInsights?: ReportAIInsights;
  existingReports?: FinancialReport[];
}

/**
 * The single source of truth for generating a FinancialReport.
 * Aggregates: Dashboard Data + Score Engine + Loan Engine + SimulationData.
 * Assigns version numbers based on existing history.
 */
export function generateReport(params: GenerateReportParams): FinancialReport {
  const { reportType, simulationData, aiInsights } = params;
  
  // Use ReportService as source of truth for versions if existingReports not provided
  const existingReports = params.existingReports || ReportService.getReports();

  const report = financialReport;
  const score = report.score;
  const baseMonthlyRevenue = parseRevenue(dashboard?.summary?.revenue?.value ?? "0");
  const businessId = report.userId;
  const businessName = "Mehta Traders"; // Hardcoded for demo

  // Resolve Inputs
  const monthlyRevenue = simulationData ? simulationData.metrics.inputs.monthlyRevenue : baseMonthlyRevenue;

  // Resolve Score Engine metrics
  const healthResult = simulationData ? simulationData.metrics.healthResult : {
    overallScore: score.overallScore,
    riskLevel: (dashboard.summary.riskLevel.level === "High" ? "High Risk" : dashboard.summary.riskLevel.level) as any,
    loanEligibility: (dashboard.summary.loanEligibility.status) as any,
    breakdown: {
      gst: score.gstComplianceScore,
      cashFlow: score.cashFlowScore,
      revenue: score.profitabilityScore,
      upi: score.upiActivityScore,
      epfo: score.epfoComplianceScore,
    },
  };

  // Resolve Loan Engine metrics
  const loanResult = simulationData ? simulationData.metrics.loanResult : LoanEngine.evaluate({
    overallScore: score.overallScore,
    gstCompliance: score.gstComplianceScore,
    revenueScore: score.profitabilityScore,
    cashFlowScore: score.cashFlowScore,
    upiScore: score.upiActivityScore,
    epfoStability: score.epfoComplianceScore,
    riskLevel: healthResult.riskLevel,
    monthlyRevenue,
  });

  const TYPE_NAME_MAP: Record<ReportType, string> = {
    financial_health: "Financial Health Report",
    loan_readiness: "Loan Readiness Report",
    risk_assessment: "Risk Assessment Report",
    ai_advisory: "AI Advisory Report",
    simulation: "Simulation Report",
    executive_summary: "Executive Summary",
  };

  const assessmentDate = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  }).format(new Date());

  const cashFlowMargin = (healthResult.breakdown.cashFlow / 100) * 0.2;
  const monthlyCashFlow = Math.round(monthlyRevenue * cashFlowMargin);

  // Versioning Logic
  const sameTypeAndBusiness = existingReports.filter(
    (r) => r.type === reportType && r.businessId === businessId && !r.isArchived
  );
  const maxVersion = sameTypeAndBusiness.reduce((max, r) => Math.max(max, r.version), 0);
  const version = maxVersion + 1;

  const now = new Date().toISOString();
  
  // Custom name if simulator
  const name = simulationData ? `${TYPE_NAME_MAP[reportType]} - ${simulationData.scenarioName}` : TYPE_NAME_MAP[reportType];

  return {
    id: `report-${reportType}-${businessId}-v${version}-${Date.now()}`,
    businessId,
    name,
    type: reportType,
    version,
    isLatest: true, // Will be handled properly by ReportService.addReport
    isArchived: false,
    
    // Scenario fields
    scenarioId: simulationData?.scenarioId,
    scenarioName: simulationData?.scenarioName,
    createdFrom: simulationData ? "simulator" : "system",
    
    status: "Generated",
    createdAt: now,
    updatedAt: now,
    generatedAt: now,
    assessmentDate,
    businessName,
    generatedBy: "MSME360 AI",
    
    healthResult,
    loanResult,
    
    monthlyRevenue,
    monthlyExpenses: Math.max(0, monthlyRevenue - monthlyCashFlow),
    monthlyCashFlow,
    gstCompliancePercent: healthResult.breakdown.gst,
    upiTransactionVolume: Math.round((healthResult.breakdown.upi / 100) * 1000000),
    epfoEmployeeCount: 28, // Mock default
    
    simulationInputs: simulationData ? simulationData.metrics.inputs : undefined,
    simulationOutputs: simulationData ? { healthResult, loanResult } : undefined,
    
    aiInsights
  };
}

/**
 * Generate all standard report types for initial state.
 */
export function generateInitialReports(): FinancialReport[] {
  const types: ReportType[] = [
    "executive_summary",
    "financial_health",
    "loan_readiness",
    "risk_assessment",
    "ai_advisory",
  ];
  return types.map((t) => generateReport({ reportType: t, existingReports: [] }));
}
