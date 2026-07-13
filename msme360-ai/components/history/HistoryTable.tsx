"use client";

import React from "react";
import type { FinancialReport } from "@/types/report";
import { ReportService } from "@/lib/report-service";
import { ChevronRight, MoreVertical, Archive, Copy, Trash2, Edit2, Play, GitCompare } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

interface HistoryTableProps {
  reports: FinancialReport[];
  onOpen: (report: FinancialReport) => void;
  onCompare: (report: FinancialReport) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}

export function HistoryTable({
  reports,
  onOpen,
  onCompare,
  onArchive,
  onDelete,
  onDuplicate,
}: HistoryTableProps) {
  if (reports.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-2xl p-12 text-center shadow-sm">
        <p className="text-gray-500 dark:text-gray-400 font-semibold">No assessments found matching the filters.</p>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    return new Intl.DateTimeFormat("en-IN", { month: "short", day: "numeric", year: "numeric" }).format(new Date(dateStr));
  };
  const formatTime = (dateStr: string) => {
    return new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "numeric", hour12: true }).format(new Date(dateStr));
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl shadow-sm overflow-hidden" data-testid="history-table-container">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap" data-testid="history-table">
          <thead>
            <tr className="border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-gray-800/30">
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Assessment</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Score & Risk</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Loan Status</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 hidden lg:table-cell">Date Generated</th>
              <th className="px-6 py-4 text-right text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {reports.map((report) => {
              const badge = ReportService.getTypeBadgeConfig(report.type);
              const scoreColor = ReportService.getScoreColor(report.healthResult.overallScore);

              return (
                <tr key={report.id} className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors" data-testid={`history-row-${report.id}`}>
                  {/* Name & Type */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" onClick={() => onOpen(report)}>
                          {report.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${badge.color}`}>
                            {badge.label}
                          </span>
                          <span className="text-[11px] text-gray-500 dark:text-gray-400">v{report.version}</span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Score & Risk */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`text-lg font-black ${scoreColor}`}>
                        {report.healthResult.overallScore}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 font-medium">/ 100</span>
                        <span className="text-[11px] font-semibold text-gray-600 dark:text-gray-300">
                          {report.healthResult.riskLevel}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Loan */}
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-gray-900 dark:text-gray-100">
                      {report.healthResult.loanEligibility}
                    </p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">
                      {ReportService.formatCurrency(report.loanResult.estimatedAmount)}
                    </p>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4 hidden lg:table-cell">
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {formatDate(report.createdAt)}
                    </p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">
                      {formatTime(report.createdAt)}
                    </p>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => onOpen(report)}
                        data-testid={`btn-view-report-${report.id}`}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-900/30 transition-colors"
                      >
                        View
                      </button>
                      <button
                        onClick={() => onCompare(report)}
                        data-testid={`btn-compare-report-${report.id}`}
                        className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
                        title="Compare"
                      >
                        <GitCompare className="w-4 h-4" />
                      </button>
                      
                      <DropdownMenu.Root>
                        <DropdownMenu.Trigger asChild>
                          <button data-testid={`btn-report-menu-${report.id}`} className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </DropdownMenu.Trigger>
                        <DropdownMenu.Portal>
                          <DropdownMenu.Content align="end" className="w-48 bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-xl shadow-xl overflow-hidden p-1 z-50">
                            <DropdownMenu.Item data-testid={`menu-duplicate-${report.id}`} className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer outline-none" onClick={() => onDuplicate(report.id)}>
                              <Copy className="w-4 h-4" /> Duplicate
                            </DropdownMenu.Item>
                            <DropdownMenu.Item data-testid={`menu-archive-${report.id}`} className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer outline-none" onClick={() => onArchive(report.id)}>
                              <Archive className="w-4 h-4" /> Archive
                            </DropdownMenu.Item>
                            <DropdownMenu.Separator className="h-px bg-gray-200 dark:bg-white/10 my-1" />
                            <DropdownMenu.Item data-testid={`menu-delete-${report.id}`} className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg cursor-pointer outline-none" onClick={() => onDelete(report.id)}>
                              <Trash2 className="w-4 h-4" /> Delete
                            </DropdownMenu.Item>
                          </DropdownMenu.Content>
                        </DropdownMenu.Portal>
                      </DropdownMenu.Root>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
