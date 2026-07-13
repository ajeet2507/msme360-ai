import type { FinancialReport, ReportType } from "@/types/report";

export class ReportService {
  private static STORAGE_KEY = "msme360_reports_v1";

  static getScoreColor(score: number): string {
    if (score >= 80) return "text-emerald-500";
    if (score >= 60) return "text-blue-500";
    if (score >= 40) return "text-amber-500";
    return "text-red-500";
  }

  static getScoreBg(score: number): string {
    if (score >= 80) return "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400";
    if (score >= 60) return "bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400";
    if (score >= 40) return "bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400";
    return "bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400";
  }

  static formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  static getTypeBadgeConfig(type: ReportType) {
    const config = {
      financial_health: { label: "Financial Health", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300" },
      loan_readiness: { label: "Loan Readiness", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300" },
      risk_assessment: { label: "Risk Assessment", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300" },
      ai_advisory: { label: "AI Advisory", color: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300" },
      simulation: { label: "Simulation", color: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300" },
      executive_summary: { label: "Exec Summary", color: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300" },
    };
    return config[type] || config.executive_summary;
  }

  // ─── Local Storage Operations ────────────────────────────────────────────────

  static getReports(): FinancialReport[] {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Failed to parse reports from localStorage", e);
    }
    return [];
  }

  static getReportById(reportId: string): FinancialReport | null {
    const reports = this.getReports();
    return reports.find(r => r.id === reportId) || null;
  }

  static saveReports(reports: FinancialReport[]): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(reports));
      // Dispatch custom event for cross-component sync
      window.dispatchEvent(new Event('msme360_reports_updated'));
    }
  }

  static addReport(report: FinancialReport): void {
    const reports = this.getReports();
    
    // Manage isLatest
    if (report.isLatest) {
      reports.forEach(r => {
        if (r.type === report.type && r.businessId === report.businessId) {
          r.isLatest = false;
        }
      });
    }

    reports.push(report);
    this.saveReports(reports);
  }

  static updateReport(report: FinancialReport): void {
    const reports = this.getReports();
    const index = reports.findIndex(r => r.id === report.id);
    if (index !== -1) {
      reports[index] = report;
      this.saveReports(reports);
    }
  }

  static deleteReport(reportId: string): void {
    const reports = this.getReports();
    const index = reports.findIndex(r => r.id === reportId);
    
    if (index !== -1) {
      const deletedReport = reports[index];
      reports.splice(index, 1);
      
      // If we deleted the latest report, assign isLatest to the previous highest version
      if (deletedReport.isLatest) {
        const siblings = reports.filter(r => r.type === deletedReport.type && r.businessId === deletedReport.businessId && !r.isArchived);
        if (siblings.length > 0) {
          const highestVersionSibling = siblings.reduce((prev, curr) => curr.version > prev.version ? curr : prev);
          highestVersionSibling.isLatest = true;
        }
      }

      this.saveReports(reports);
    }
  }

  static archiveReport(reportId: string): void {
    const report = this.getReportById(reportId);
    if (report) {
      report.isArchived = true;
      if (report.isLatest) {
        report.isLatest = false;
        // Promote another to latest
        const reports = this.getReports();
        const siblings = reports.filter(r => r.type === report.type && r.businessId === report.businessId && !r.isArchived && r.id !== reportId);
        if (siblings.length > 0) {
          const highestVersionSibling = siblings.reduce((prev, curr) => curr.version > prev.version ? curr : prev);
          const siblingIndex = reports.findIndex(r => r.id === highestVersionSibling.id);
          if (siblingIndex !== -1) {
            reports[siblingIndex].isLatest = true;
          }
        }
        this.saveReports(reports);
      } else {
        this.updateReport(report);
      }
    }
  }

  static duplicateReport(reportId: string): void {
    const report = this.getReportById(reportId);
    if (!report) return;

    const reports = this.getReports();
    const sameTypeAndBusiness = reports.filter(
      (r) => r.type === report.type && r.businessId === report.businessId
    );
    const maxVersion = sameTypeAndBusiness.reduce((max, r) => Math.max(max, r.version), 0);
    const newVersion = maxVersion + 1;
    
    // Strip isLatest from old reports
    reports.forEach(r => {
      if (r.type === report.type && r.businessId === report.businessId) {
        r.isLatest = false;
      }
    });

    const now = new Date().toISOString();
    const duplicatedReport: FinancialReport = {
      ...report,
      id: `report-${report.type}-${report.businessId}-v${newVersion}-${Date.now()}`,
      name: `${report.name} (Copy)`,
      version: newVersion,
      isLatest: true,
      isArchived: false,
      createdAt: now,
      updatedAt: now,
      generatedAt: now,
    };

    reports.push(duplicatedReport);
    this.saveReports(reports);
  }

  static compareReports(reportIdA: string, reportIdB: string): [FinancialReport, FinancialReport] | null {
    const a = this.getReportById(reportIdA);
    const b = this.getReportById(reportIdB);
    if (a && b) return [a, b];
    return null;
  }
}
