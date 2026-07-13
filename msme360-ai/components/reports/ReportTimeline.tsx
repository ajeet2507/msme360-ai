"use client";

import React from "react";
import { X, Clock, FileText, ArrowRight, ArrowDown } from "lucide-react";
import type { FinancialReport } from "@/types/report";
import { ReportService } from "@/lib/report-service";

interface ReportTimelineProps {
  reports: FinancialReport[]; // ALL reports to filter through
  isOpen: boolean;
  onClose: () => void;
  onSelect: (report: FinancialReport) => void;
}

export function ReportTimeline({ reports, isOpen, onClose, onSelect }: ReportTimelineProps) {
  if (!isOpen) return null;

  // Group active reports by businessId + type
  const activeReports = reports.filter(r => !r.isArchived);
  
  // Create groups
  const groups: Record<string, FinancialReport[]> = {};
  activeReports.forEach(r => {
    const key = `${r.type}-${r.businessId}`;
    if (!groups[key]) groups[key] = [];
    groups[key].push(r);
  });

  // Sort groups by the latest report's generatedAt
  const sortedGroupKeys = Object.keys(groups).sort((a, b) => {
    const latestA = Math.max(...groups[a].map(r => new Date(r.generatedAt).getTime()));
    const latestB = Math.max(...groups[b].map(r => new Date(r.generatedAt).getTime()));
    return latestB - latestA;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-gray-900 w-full max-w-4xl h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-6 py-5 border-b border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-gray-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
              <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900 dark:text-gray-100">Version History Timeline</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Track the evolution of your financial assessments</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-12">
          {sortedGroupKeys.length === 0 && (
            <div className="text-center text-gray-500 py-10">No report history available.</div>
          )}

          {sortedGroupKeys.map((key) => {
            const groupReports = groups[key].sort((a, b) => a.version - b.version); // oldest to newest
            if (groupReports.length === 0) return null;
            const typeBadge = ReportService.getTypeBadgeConfig(groupReports[0].type);

            return (
              <div key={key} className="space-y-6">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-gray-900 dark:text-gray-100">{groupReports[0].businessName}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${typeBadge.color}`}>{typeBadge.label}</span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  {groupReports.map((report, idx) => (
                    <React.Fragment key={report.id}>
                      <button
                        onClick={() => { onSelect(report); onClose(); }}
                        className={`relative w-full sm:w-64 text-left p-5 rounded-2xl border transition-all ${
                          report.isLatest 
                            ? "bg-indigo-50/50 dark:bg-indigo-900/10 border-indigo-200 dark:border-indigo-800/40 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 shadow-sm"
                            : "bg-white dark:bg-gray-900 border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-gray-800"
                        }`}
                      >
                        {report.isLatest && (
                          <span className="absolute -top-2.5 -right-2.5 bg-indigo-500 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full shadow-sm">
                            Latest
                          </span>
                        )}
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5 text-gray-400" /> Version {report.version}
                          </span>
                          <span className={`text-sm font-black ${ReportService.getScoreColor(report.healthResult.overallScore)}`}>
                            {report.healthResult.overallScore}/100
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{new Date(report.generatedAt).toLocaleString("en-IN")}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-300 font-medium">{report.healthResult.riskLevel}</p>
                      </button>

                      {idx < groupReports.length - 1 && (
                        <div className="text-gray-300 dark:text-gray-700">
                          <ArrowRight className="w-6 h-6 hidden sm:block" />
                          <ArrowDown className="w-6 h-6 block sm:hidden my-2" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
