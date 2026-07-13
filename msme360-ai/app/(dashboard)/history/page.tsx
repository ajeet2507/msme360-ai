"use client";

import React, { useState } from "react";
import { useHistory } from "@/hooks/useHistory";
import { HistoryHeader } from "@/components/history/HistoryHeader";
import { HistoryCards } from "@/components/history/HistoryCards";
import { HistoryFilters } from "@/components/history/HistoryFilters";
import { HistoryTable } from "@/components/history/HistoryTable";
import { HistoryTimeline } from "@/components/history/HistoryTimeline";
import { ActivityFeed } from "@/components/history/ActivityFeed";
import { ReportViewer } from "@/components/reports/ReportViewer";
import { ReportComparison } from "@/components/reports/ReportComparison";
import { History } from "lucide-react";
import Link from "next/link";

export default function AssessmentHistoryPage() {
  const {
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
    startComparison,
    clearComparison,
  } = useHistory();

  if (!isLoaded) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
      </div>
    );
  }

  if (allReports.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-8">
        <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/20 rounded-3xl flex items-center justify-center mb-6">
          <History className="w-10 h-10 text-indigo-500" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 dark:text-gray-100 mb-2">No History Found</h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-md text-center mb-8">
          You haven't generated any financial assessments yet. Head over to the Dashboard to generate your first report.
        </p>
        <Link
          href="/dashboard"
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-all active:scale-95 shadow-sm"
        >
          Go to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto min-h-full">
      <HistoryHeader totalCount={kpis.total} onRefresh={resetFilters} />
      
      <HistoryCards kpis={kpis} />

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left Column (Main Content) */}
        <div className="xl:col-span-3">
          <HistoryFilters
            filters={filters}
            updateFilter={updateFilter}
            resetFilters={resetFilters}
          />

          {filters.view === "table" ? (
            <HistoryTable
              reports={filteredReports}
              onOpen={openReport}
              onCompare={(r) => startComparison(r, filteredReports[1] || r)}
              onArchive={archiveReport}
              onDelete={deleteReport}
              onDuplicate={duplicateReport}
            />
          ) : (
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-6 shadow-sm">
              <HistoryTimeline reports={filteredReports} onOpen={openReport} />
            </div>
          )}
        </div>

        {/* Right Column (Activity Feed) */}
        <div className="xl:col-span-1">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl shadow-sm overflow-hidden sticky top-24">
            <div className="px-6 py-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-gray-800/30">
              <h3 className="font-bold text-gray-900 dark:text-gray-100">Activity Timeline</h3>
            </div>
            <ActivityFeed events={activityEvents} />
          </div>
        </div>
      </div>

      {/* Overlays */}
      {selectedReport && (
        <ReportViewer
          report={selectedReport}
          isLoadingAI={isLoadingAI}
          onClose={closeReport}
        />
      )}

      {comparisonPair && (
        <ReportComparison
          initialReports={comparisonPair}
          allReports={allReports}
          onClose={clearComparison}
        />
      )}
    </div>
  );
}
