import type { FinancialReport, ReportType } from "@/types/report";

// ─── Activity Event ────────────────────────────────────────────────────────────

export type ActivityEventType =
  | "assessment_generated"
  | "report_generated"
  | "simulation_created"
  | "report_compared"
  | "ai_coach_used"
  | "loan_report_generated"
  | "report_archived"
  | "report_deleted"
  | "report_renamed"
  | "report_duplicated";

export interface ActivityEvent {
  id: string;
  type: ActivityEventType;
  title: string;
  description: string;
  timestamp: string;
  reportId?: string;
  reportType?: ReportType;
  metadata?: Record<string, string | number | boolean>;
}

// ─── History Entry ────────────────────────────────────────────────────────────

export interface HistoryEntry {
  report: FinancialReport;
  linkedReports: FinancialReport[]; // same businessId, all versions
  activityEvents: ActivityEvent[];
}

// ─── History Filters ──────────────────────────────────────────────────────────

export interface HistoryFiltersState {
  search: string;
  type: ReportType | "all";
  riskLevel: "all" | "Low Risk" | "Medium Risk" | "High Risk";
  loanEligibility: "all" | "Eligible" | "Conditional" | "Not Eligible";
  dateRange: "all" | "today" | "week" | "month" | "quarter";
  sortBy: "newest" | "oldest" | "highest_score" | "lowest_score";
  view: "table" | "timeline";
}
