"use client";

import React from "react";
import type { FinancialReport } from "@/types/report";
import { ReportService } from "@/lib/report-service";
import { FileText, ArrowRight } from "lucide-react";

interface HistoryTimelineProps {
  reports: FinancialReport[];
  onOpen: (report: FinancialReport) => void;
}

export function HistoryTimeline({ reports, onOpen }: HistoryTimelineProps) {
  if (reports.length === 0) return null;

  const formatDate = (dateStr: string) => {
    return new Intl.DateTimeFormat("en-IN", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "numeric", hour12: true }).format(new Date(dateStr));
  };

  return (
    <div className="relative border-l-2 border-indigo-100 dark:border-indigo-900/30 ml-4 py-4 space-y-8">
      {reports.map((report) => {
        const badge = ReportService.getTypeBadgeConfig(report.type);
        const scoreColor = ReportService.getScoreColor(report.healthResult.overallScore);

        return (
          <div key={report.id} className="relative pl-8 group">
            {/* Timeline Node */}
            <div className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-white dark:bg-gray-900 border-4 border-indigo-500 shadow-sm group-hover:scale-125 transition-transform" />

            <div 
              onClick={() => onOpen(report)}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800 transition-all cursor-pointer flex flex-col sm:flex-row gap-6"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${badge.color}`}>
                    {badge.label}
                  </span>
                  <span className="text-[11px] text-gray-400 font-semibold">
                    {formatDate(report.createdAt)}
                  </span>
                </div>
                
                <h4 className="text-lg font-black text-gray-900 dark:text-gray-100 mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {report.name}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">
                  Generated {report.createdFrom === "simulator" ? "from simulation" : "by system"} · Version {report.version}
                </p>

                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-0.5">Health Score</p>
                    <p className={`text-xl font-black ${scoreColor}`}>{report.healthResult.overallScore}/100</p>
                  </div>
                  <div className="w-px h-8 bg-gray-200 dark:bg-white/10" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-0.5">Risk Level</p>
                    <p className="text-sm font-bold text-gray-700 dark:text-gray-300">{report.healthResult.riskLevel}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center sm:justify-end shrink-0">
                <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
