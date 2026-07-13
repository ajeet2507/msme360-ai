"use client";

import React from "react";
import { useReports } from "@/hooks/useReports";
import { ReportsHeader } from "@/components/reports/ReportsHeader";
import { ReportCards } from "@/components/reports/ReportCards";
import { ReportFilters } from "@/components/reports/ReportFilters";
import { ReportList } from "@/components/reports/ReportList";
import { ReportViewer } from "@/components/reports/ReportViewer";
import { ReportEmptyState } from "@/components/reports/ReportEmptyState";
import { ReportTimeline } from "@/components/reports/ReportTimeline";
import { ReportComparison } from "@/components/reports/ReportComparison";

export default function ReportsPage() {
  const {
    reports,
    filteredReports,
    filters,
    kpis,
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
  } = useReports();

  if (!isLoaded) {
    return <div className="min-h-full bg-gray-50 dark:bg-gray-950 p-6 sm:p-8 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-full bg-gray-50 dark:bg-gray-950 p-6 sm:p-8">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <ReportsHeader onGenerate={generateNewReport} isGenerating={isGenerating} />

        {/* KPI Cards */}
        <ReportCards
          total={kpis.total}
          latest={kpis.latest}
          avgScore={kpis.avgScore}
          eligible={kpis.eligible}
          highRisk={kpis.highRisk}
        />

        {/* Filters */}
        <ReportFilters filters={filters} onUpdate={updateFilter} onReset={resetFilters} />

        {/* Report List or Empty State */}
        {filteredReports.length === 0 ? (
          <ReportEmptyState />
        ) : (
          <ReportList
            reports={filteredReports}
            onView={openReport}
            onDelete={deleteReport}
            onDuplicate={duplicateReport}
            onRename={renameReport}
            onArchive={archiveReport}
            onCompare={(r) => setComparisonReports([r, null as any])}
            onHistory={() => setIsTimelineOpen(true)}
          />
        )}
      </div>

      {/* Modals */}
      {selectedReport && (
        <ReportViewer
          report={selectedReport}
          isLoadingAI={isLoadingAI}
          onClose={closeReport}
        />
      )}

      <ReportTimeline 
        reports={reports}
        isOpen={isTimelineOpen}
        onClose={() => setIsTimelineOpen(false)}
        onSelect={openReport}
      />

      {comparisonReports && (
        <ReportComparison 
          initialReports={comparisonReports}
          allReports={reports}
          onClose={() => setComparisonReports(null)}
        />
      )}
    </div>
  );
}
