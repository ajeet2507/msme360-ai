import type { FinancialReport } from "@/types/report";
import type { ActivityEvent, ActivityEventType, HistoryFiltersState } from "@/types/history";
import { ReportService } from "@/lib/report-service";

const ACTIVITY_STORAGE_KEY = "msme360_activity_v1";

// ─── Activity Feed ─────────────────────────────────────────────────────────────

export class HistoryService {

  // ── Activity Log ────────────────────────────────────────────────────────────

  static getActivityEvents(): ActivityEvent[] {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem(ACTIVITY_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  static logActivity(params: {
    type: ActivityEventType;
    title: string;
    description: string;
    reportId?: string;
    reportType?: string;
    metadata?: Record<string, string | number | boolean>;
  }): void {
    if (typeof window === "undefined") return;
    const events = this.getActivityEvents();
    const event: ActivityEvent = {
      id: crypto.randomUUID(),
      type: params.type,
      title: params.title,
      description: params.description,
      timestamp: new Date().toISOString(),
      reportId: params.reportId,
      reportType: params.reportType as any,
      metadata: params.metadata,
    };
    // Prepend and cap at 200 events
    events.unshift(event);
    if (events.length > 200) events.length = 200;
    localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(events));
    window.dispatchEvent(new Event("msme360_activity_updated"));
  }

  static clearActivityLog(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(ACTIVITY_STORAGE_KEY);
      window.dispatchEvent(new Event("msme360_activity_updated"));
    }
  }

  // ── Derived History ──────────────────────────────────────────────────────────

  /**
   * Returns all non-archived reports, enriched with linked reports.
   */
  static getAllHistory(): FinancialReport[] {
    return ReportService.getReports();
  }

  /**
   * Apply filters to a list of reports.
   */
  static applyFilters(
    reports: FinancialReport[],
    filters: HistoryFiltersState
  ): FinancialReport[] {
    let result = [...reports];

    // Search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.businessName.toLowerCase().includes(q) ||
          r.type.toLowerCase().includes(q)
      );
    }

    // Type
    if (filters.type !== "all") {
      result = result.filter((r) => r.type === filters.type);
    }

    // Risk Level
    if (filters.riskLevel !== "all") {
      result = result.filter(
        (r) => r.healthResult.riskLevel === filters.riskLevel
      );
    }

    // Loan Eligibility
    if (filters.loanEligibility !== "all") {
      result = result.filter(
        (r) => r.healthResult.loanEligibility === filters.loanEligibility
      );
    }

    // Date Range
    if (filters.dateRange !== "all") {
      const now = new Date();
      const cutoff = new Date();
      if (filters.dateRange === "today") {
        cutoff.setHours(0, 0, 0, 0);
      } else if (filters.dateRange === "week") {
        cutoff.setDate(now.getDate() - 7);
      } else if (filters.dateRange === "month") {
        cutoff.setMonth(now.getMonth() - 1);
      } else if (filters.dateRange === "quarter") {
        cutoff.setMonth(now.getMonth() - 3);
      }
      result = result.filter(
        (r) => new Date(r.createdAt).getTime() >= cutoff.getTime()
      );
    }

    // Sort
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case "highest_score":
          return b.healthResult.overallScore - a.healthResult.overallScore;
        case "lowest_score":
          return a.healthResult.overallScore - b.healthResult.overallScore;
        default:
          return 0;
      }
    });

    return result;
  }

  // ── KPIs ────────────────────────────────────────────────────────────────────

  static computeKPIs(reports: FinancialReport[]) {
    const active = reports.filter((r) => !r.isArchived);
    const simulations = active.filter((r) => r.type === "simulation");
    const totalEvents = this.getActivityEvents().length;
    const avgScore =
      active.length > 0
        ? Math.round(
            active.reduce((s, r) => s + r.healthResult.overallScore, 0) /
              active.length
          )
        : 0;
    const highestScore =
      active.length > 0
        ? Math.max(...active.map((r) => r.healthResult.overallScore))
        : 0;

    return {
      total: active.length,
      simulations: simulations.length,
      avgScore,
      highestScore,
      totalActivity: totalEvents,
    };
  }

  // ── Activity Label Helpers ──────────────────────────────────────────────────

  static getActivityIcon(type: ActivityEventType): string {
    const map: Record<ActivityEventType, string> = {
      assessment_generated: "BarChart3",
      report_generated: "FileText",
      simulation_created: "FlaskConical",
      report_compared: "GitCompare",
      ai_coach_used: "BrainCircuit",
      loan_report_generated: "Banknote",
      report_archived: "Archive",
      report_deleted: "Trash2",
      report_renamed: "Edit2",
      report_duplicated: "Copy",
    };
    return map[type] || "Activity";
  }

  static getActivityColor(type: ActivityEventType): string {
    const map: Record<ActivityEventType, string> = {
      assessment_generated: "text-blue-500 bg-blue-50 dark:bg-blue-900/20",
      report_generated: "text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20",
      simulation_created: "text-violet-500 bg-violet-50 dark:bg-violet-900/20",
      report_compared: "text-teal-500 bg-teal-50 dark:bg-teal-900/20",
      ai_coach_used: "text-purple-500 bg-purple-50 dark:bg-purple-900/20",
      loan_report_generated: "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20",
      report_archived: "text-amber-500 bg-amber-50 dark:bg-amber-900/20",
      report_deleted: "text-red-500 bg-red-50 dark:bg-red-900/20",
      report_renamed: "text-gray-500 bg-gray-50 dark:bg-gray-800/50",
      report_duplicated: "text-cyan-500 bg-cyan-50 dark:bg-cyan-900/20",
    };
    return map[type] || "text-gray-500 bg-gray-50";
  }

  static formatRelativeTime(timestamp: string): string {
    const now = Date.now();
    const then = new Date(timestamp).getTime();
    const diffMs = now - then;
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffSecs < 60) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return new Date(timestamp).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }
}
