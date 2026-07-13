"use client";

import React, { useState } from "react";
import { Eye, Trash2, Files, Edit2, Archive, GitCompare, History, CheckCircle } from "lucide-react";
import type { FinancialReport } from "@/types/report";
import { ReportService } from "@/lib/report-service";

interface ReportListProps {
  reports: FinancialReport[];
  onView: (report: FinancialReport) => void;
  onDelete: (id: string) => void;
  onDuplicate: (report: FinancialReport) => void;
  onRename: (id: string, name: string) => void;
  onArchive: (id: string) => void;
  onCompare: (report: FinancialReport) => void;
  onHistory: () => void;
}

export function ReportList({
  reports,
  onView,
  onDelete,
  onDuplicate,
  onRename,
  onArchive,
  onCompare,
  onHistory
}: ReportListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const handleSaveRename = (id: string) => {
    if (editName.trim()) {
      onRename(id, editName.trim());
    }
    setEditingId(null);
  };

  return (
    <div
      className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl shadow-sm overflow-hidden"
      data-testid="report-list"
    >
      {/* Table header */}
      <div className="hidden lg:grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_auto] gap-4 px-6 py-3 bg-gray-50/80 dark:bg-gray-800/50 border-b border-gray-200 dark:border-white/10">
        {["Report Name", "Type", "Date", "Score", "Risk", "Loan Status", "Actions"].map((h) => (
          <p key={h} className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">{h}</p>
        ))}
      </div>

      <div className="divide-y divide-gray-100 dark:divide-white/5">
        {reports.map((report) => {
          const typeBadge = ReportService.getTypeBadgeConfig(report.type);
          const scoreClass = ReportService.getScoreColor(report.healthResult.overallScore);
          const isEditing = editingId === report.id;

          return (
            <div
              key={report.id}
              className="group px-6 py-4 hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors animate-in fade-in duration-200 relative"
              data-testid={`report-list-item-${report.id}`}
            >
              {report.isLatest && (
                <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 rounded-r" />
              )}
              
              {/* Mobile layout */}
              <div className="lg:hidden space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    {isEditing ? (
                      <div className="flex items-center gap-2">
                        <input
                          autoFocus
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          onBlur={() => handleSaveRename(report.id)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSaveRename(report.id)}
                          className="w-full text-sm font-bold bg-white dark:bg-gray-800 border border-indigo-300 dark:border-indigo-700 rounded px-2 py-1 outline-none"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-sm text-gray-900 dark:text-gray-100">{report.name} <span className="text-gray-400 font-normal">v{report.version}</span></p>
                        {report.isLatest && <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-indigo-100 text-indigo-700 uppercase">Latest</span>}
                      </div>
                    )}
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{report.businessName} · {report.assessmentDate}</p>
                  </div>
                  <span className={`shrink-0 text-[10px] font-bold px-2 py-1 rounded-lg ${typeBadge.color}`}>{typeBadge.label}</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className={`font-black ${scoreClass}`}>{report.healthResult.overallScore}/100</span>
                  <span className="text-gray-500 dark:text-gray-400">{report.healthResult.riskLevel}</span>
                  <span className="text-gray-500 dark:text-gray-400">{report.healthResult.loanEligibility}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <button onClick={() => onView(report)} className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"><Eye className="w-3.5 h-3.5" /> View</button>
                  <button onClick={() => onCompare(report)} className="flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline"><GitCompare className="w-3.5 h-3.5" /> Compare</button>
                  <button onClick={() => { setEditingId(report.id); setEditName(report.name); }} className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"><Edit2 className="w-3.5 h-3.5" /> Rename</button>
                  <button onClick={() => onArchive(report.id)} className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:text-amber-700"><Archive className="w-3.5 h-3.5" /> Archive</button>
                </div>
              </div>

              {/* Desktop layout */}
              <div className="hidden lg:grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_auto] gap-4 items-center">
                <div className="min-w-0 pr-4">
                  {isEditing ? (
                    <div className="flex items-center gap-2">
                      <input
                        autoFocus
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        onBlur={() => handleSaveRename(report.id)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSaveRename(report.id)}
                        className="w-full text-sm font-semibold bg-white dark:bg-gray-800 border border-indigo-300 dark:border-indigo-700 rounded px-2 py-0.5 outline-none focus:ring-2 focus:ring-indigo-500/20"
                      />
                      <button onMouseDown={() => handleSaveRename(report.id)} className="p-1 text-emerald-600 hover:bg-emerald-50 rounded"><CheckCircle className="w-4 h-4"/></button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm text-gray-900 dark:text-gray-100 truncate">{report.name} <span className="text-gray-400 font-normal">v{report.version}</span></p>
                      {report.isLatest && <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 uppercase shrink-0">Latest</span>}
                    </div>
                  )}
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">{report.businessName}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-lg w-fit ${typeBadge.color}`}>{typeBadge.label}</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">{report.assessmentDate}</span>
                <span className={`text-sm font-black ${scoreClass}`}>{report.healthResult.overallScore}/100</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">{report.healthResult.riskLevel}</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">{report.healthResult.loanEligibility}</span>
                
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onView(report)}
                    title="View"
                    data-testid={`btn-report-view-${report.id}`}
                    className="p-1.5 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-indigo-500 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onCompare(report)}
                    title="Compare"
                    data-testid={`btn-report-compare-${report.id}`}
                    className="p-1.5 rounded-lg hover:bg-violet-50 dark:hover:bg-violet-900/30 text-violet-500 transition-colors"
                  >
                    <GitCompare className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onHistory()}
                    title="Version History"
                    data-testid={`btn-report-history-${report.id}`}
                    className="p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 text-blue-500 transition-colors"
                  >
                    <History className="w-4 h-4" />
                  </button>
                  <div className="w-px h-4 bg-gray-200 dark:bg-white/10 mx-1" />
                  <button
                    onClick={() => { setEditingId(report.id); setEditName(report.name); }}
                    title="Rename"
                    data-testid={`btn-report-rename-${report.id}`}
                    className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDuplicate(report)}
                    title="Duplicate"
                    data-testid={`btn-report-duplicate-${report.id}`}
                    className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
                  >
                    <Files className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onArchive(report.id)}
                    title="Archive"
                    data-testid={`btn-report-archive-${report.id}`}
                    className="p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-500 transition-colors"
                  >
                    <Archive className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(report.id)}
                    title="Delete"
                    data-testid={`btn-report-delete-${report.id}`}
                    className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
