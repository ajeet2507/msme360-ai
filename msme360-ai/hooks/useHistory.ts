import { useState, useEffect, useCallback } from "react";
import type { FinancialReport } from "@/types/report";
import type { ActivityEvent, HistoryFiltersState } from "@/types/history";
import { HistoryService } from "@/lib/history-service";
import { ReportService } from "@/lib/report-service";
import toast from "react-hot-toast";

const DEFAULT_FILTERS: HistoryFiltersState = {
  search: "",
  type: "all",
  riskLevel: "all",
  loanEligibility: "all",
  dateRange: "all",
  sortBy: "newest",
  view: "table",
};

export function useHistory() {
  const [allReports, setAllReports] = useState<FinancialReport[]>([]);
  const [activityEvents, setActivityEvents] = useState<ActivityEvent[]>([]);
  const [filters, setFilters] = useState<HistoryFiltersState>(DEFAULT_FILTERS);
  const [selectedReport, setSelectedReport] = useState<FinancialReport | null>(null);
  const [comparisonPair, setComparisonPair] = useState<[FinancialReport, FinancialReport] | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  const sync = useCallback(() => {
    setAllReports(HistoryService.getAllHistory());
    setActivityEvents(HistoryService.getActivityEvents());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("msme360_reports_updated", sync);
    window.addEventListener("msme360_activity_updated", sync);
    return () => {
      window.removeEventListener("msme360_reports_updated", sync);
      window.removeEventListener("msme360_activity_updated", sync);
    };
  }, [sync]);

  // Derived: filtered + sorted list
  const filteredReports = HistoryService.applyFilters(allReports, filters);
  const kpis = HistoryService.computeKPIs(allReports);

  const updateFilter = useCallback(<K extends keyof HistoryFiltersState>(
    key: K,
    value: HistoryFiltersState[K]
  ) => {
    setFilters((f) => ({ ...f, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  // ── Report Actions ────────────────────────────────────────────────────────────

  const openReport = useCallback(async (report: FinancialReport) => {
    setSelectedReport(report);
    if (!report.aiInsights) {
      setIsLoadingAI(true);
      try {
        const res = await fetch("/api/ai-insights", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            overallScore: report.healthResult.overallScore,
            riskLevel: report.healthResult.riskLevel,
            loanEligibility: report.healthResult.loanEligibility,
          }),
        });
        if (res.ok) {
          const ai = await res.json();
          const updated = { ...report, aiInsights: ai };
          ReportService.updateReport(updated);
          setSelectedReport(updated);
          HistoryService.logActivity({
            type: "ai_coach_used",
            title: "AI Insights Generated",
            description: `AI insights generated for "${report.name}"`,
            reportId: report.id,
            reportType: report.type,
          });
        }
      } catch {
        // silently fail AI loading
      } finally {
        setIsLoadingAI(false);
      }
    }
  }, []);

  const closeReport = useCallback(() => setSelectedReport(null), []);

  const archiveReport = useCallback((id: string) => {
    const r = ReportService.getReportById(id);
    ReportService.archiveReport(id);
    HistoryService.logActivity({
      type: "report_archived",
      title: "Report Archived",
      description: `"${r?.name}" was archived`,
      reportId: id,
      reportType: r?.type,
    });
    toast.success("Report archived");
  }, []);

  const deleteReport = useCallback((id: string) => {
    const r = ReportService.getReportById(id);
    ReportService.deleteReport(id);
    HistoryService.logActivity({
      type: "report_deleted",
      title: "Report Deleted",
      description: `"${r?.name}" was deleted`,
      reportId: id,
      reportType: r?.type,
    });
    if (selectedReport?.id === id) setSelectedReport(null);
    toast.success("Report deleted");
  }, [selectedReport]);

  const duplicateReport = useCallback((id: string) => {
    const r = ReportService.getReportById(id);
    ReportService.duplicateReport(id);
    HistoryService.logActivity({
      type: "report_duplicated",
      title: "Report Duplicated",
      description: `"${r?.name}" was duplicated`,
      reportId: id,
      reportType: r?.type,
    });
    toast.success("Report duplicated");
  }, []);

  const renameReport = useCallback((id: string, name: string) => {
    const r = ReportService.getReportById(id);
    if (r) {
      ReportService.updateReport({ ...r, name });
      HistoryService.logActivity({
        type: "report_renamed",
        title: "Report Renamed",
        description: `Report renamed to "${name}"`,
        reportId: id,
        reportType: r.type,
      });
      toast.success("Report renamed");
    }
  }, []);

  const startComparison = useCallback((reportA: FinancialReport, reportB: FinancialReport) => {
    setComparisonPair([reportA, reportB]);
    HistoryService.logActivity({
      type: "report_compared",
      title: "Reports Compared",
      description: `"${reportA.name}" vs "${reportB.name}"`,
    });
  }, []);

  const clearComparison = useCallback(() => setComparisonPair(null), []);

  return {
    allReports,
    filteredReports,
    activityEvents,
    filters,
    kpis,
    selectedReport,
    comparisonPair,
    isLoaded,
    isLoadingAI,
    updateFilter,
    resetFilters,
    openReport,
    closeReport,
    archiveReport,
    deleteReport,
    duplicateReport,
    renameReport,
    startComparison,
    clearComparison,
  };
}
