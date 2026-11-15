import { useState, useEffect } from "react";
import type { FinancialReport, ReportFiltersState, ReportType } from "@/types/report";
import { generateReport, generateInitialReports } from "@/lib/report-generator";
import { ReportService } from "@/lib/report-service";
import { SettingsService } from "@/lib/settings-service";
import { createNotification } from "@/lib/notification-service";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";

export function useReports() {
  const { user } = useAuth();
  const [reports, setReports] = useState<FinancialReport[]>([]);
  const [filters, setFilters] = useState<ReportFiltersState>({
    search: "",
    type: "all",
    riskLevel: "all",
    loanEligibility: "all",
    sortBy: "newest",
  });
  
  const [selectedReport, setSelectedReport] = useState<FinancialReport | null>(null);
  const [comparisonReports, setComparisonReports] = useState<[FinancialReport, FinancialReport] | null>(null);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const [isTimelineOpen, setIsTimelineOpen] = useState(false);

  // Sync state with ReportService & handle query parameter
  useEffect(() => {
    const handleSync = () => {
      const stored = ReportService.getReports();
      if (stored.length === 0) {
        const initial = generateInitialReports();
        ReportService.saveReports(initial);
        setReports(initial);
      } else {
        setReports(stored);
      }
      setIsLoaded(true);
    };

    handleSync();

    // Check for ?reportId= parameter
    const params = new URLSearchParams(window.location.search);
    const reportId = params.get("reportId");
    if (reportId) {
      const report = ReportService.getReportById(reportId);
      if (report) {
        setSelectedReport(report);
      }
      // Clean up URL
      const newUrl = window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);
    }

    window.addEventListener("msme360_reports_updated", handleSync);
    return () => window.removeEventListener("msme360_reports_updated", handleSync);
  }, []);

  const filteredReports = reports
    .filter(r => !r.isArchived)
    .filter((r) => {
      if (filters.search && !r.name.toLowerCase().includes(filters.search.toLowerCase()) && !r.businessName.toLowerCase().includes(filters.search.toLowerCase())) return false;
      if (filters.type !== "all" && r.type !== filters.type) return false;
      if (filters.riskLevel !== "all" && r.healthResult.riskLevel.toLowerCase() !== filters.riskLevel.toLowerCase()) return false;
      if (filters.loanEligibility !== "all" && r.healthResult.loanEligibility.toLowerCase() !== filters.loanEligibility.toLowerCase()) return false;
      return true;
    })
    .sort((a, b) => {
      switch (filters.sortBy) {
        case "newest": return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "oldest": return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case "highest_score": return b.healthResult.overallScore - a.healthResult.overallScore;
        case "lowest_score": return a.healthResult.overallScore - b.healthResult.overallScore;
        default: return 0;
      }
    });

  const updateFilter = (key: keyof ReportFiltersState, value: string) => {
    setFilters(f => ({ ...f, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({ search: "", type: "all", riskLevel: "all", loanEligibility: "all", sortBy: "newest" });
  };

  const generateNewReport = async (type: ReportType = "financial_health") => {
    setIsGenerating(true);
    try {
      await new Promise(r => setTimeout(r, 1000));
      const newReport = generateReport({ reportType: type });
      ReportService.addReport(newReport);
      toast.success("New report generated successfully");
      if (user && SettingsService.getSettings().notifications.reportGenerated) {
        try {
          await createNotification(user.uid, {
            title: "Report ready",
            message: `${newReport.name} is ready to view.`,
            type: "success",
            link: `/reports?reportId=${encodeURIComponent(newReport.id)}`,
          });
        } catch (error) {
          console.error("Could not save report notification to Firebase:", error);
          toast.error("Report created, but its notification could not be saved.");
        }
      }
    } catch (e) {
      toast.error("Failed to generate report");
    } finally {
      setIsGenerating(false);
    }
  };

  const renameReport = (id: string, name: string) => {
    const report = ReportService.getReportById(id);
    if (report) {
      report.name = name;
      ReportService.updateReport(report);
      toast.success("Report renamed");
    }
  };

  const archiveReport = (id: string) => {
    ReportService.archiveReport(id);
    toast.success("Report archived");
  };

  const deleteReport = (id: string) => {
    ReportService.deleteReport(id);
    toast.success("Report deleted");
  };

  const duplicateReport = (report: FinancialReport) => {
    ReportService.duplicateReport(report.id);
    toast.success("Report duplicated");
  };

  const openReport = async (report: FinancialReport) => {
    setSelectedReport(report);
    if (!report.aiInsights) {
      setIsLoadingAI(true);
      try {
        const res = await fetch("/api/ai-insights", { method: "POST" });
        if (res.ok) {
          const ai = await res.json();
          const updated = { ...report, aiInsights: ai };
          ReportService.updateReport(updated);
          setSelectedReport(updated);
        }
      } catch (e) {
        console.error("AI Insights fail", e);
      } finally {
        setIsLoadingAI(false);
      }
    }
  };

  const closeReport = () => {
    setSelectedReport(null);
  };

  const activeReports = reports.filter(r => !r.isArchived);
  const total = activeReports.length;
  const eligible = activeReports.filter(r => r.healthResult.loanEligibility === "Eligible").length;
  const highRisk = activeReports.filter(r => r.healthResult.riskLevel === "High Risk").length;
  const avgScore = total > 0 ? Math.round(activeReports.reduce((sum, r) => sum + r.healthResult.overallScore, 0) / total) : 0;
  
  const latestReport = [...activeReports].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];
  const latestDate = latestReport ? new Date(latestReport.createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" }) : "None";

  return {
    reports,
    filteredReports,
    filters,
    kpis: { total, eligible, highRisk, avgScore, latest: latestDate },
    selectedReport,
    comparisonReports,
    isGenerating,
    isLoadingAI,
    isLoaded,
    isTimelineOpen,
    setIsTimelineOpen,
    setComparisonReports,
    updateFilter,
    resetFilters,
    generateNewReport,
    renameReport,
    archiveReport,
    deleteReport,
    duplicateReport,
    openReport,
    closeReport,
  };
}
