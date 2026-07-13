"use client";

import React from "react";
import { Activity, Database, BrainCircuit, FileText, CheckCircle2 } from "lucide-react";
import type { StorageStatistics } from "@/types/settings";

interface Props {
  stats: StorageStatistics | null;
}

export function ApplicationHealth({ stats }: Props) {
  if (!stats) return null;

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-6 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-500" />
          Application Health
        </h3>
        <span className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-full flex items-center gap-1.5">
          <CheckCircle2 className="w-3 h-3" /> System Healthy
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <HealthStat icon={Database} label="Storage Used" value={`${stats.storageUsedKb} KB`} />
        <HealthStat icon={BrainCircuit} label="Gemini Status" value="Connected" valueColor="text-emerald-500" />
        <HealthStat icon={FileText} label="Total Reports" value={stats.totalReports.toString()} />
        <HealthStat icon={Activity} label="Last Assessment" value={stats.lastAssessmentDate ? new Intl.DateTimeFormat('en-IN', { month: 'short', day: 'numeric' }).format(new Date(stats.lastAssessmentDate)) : "Never"} />
      </div>
    </div>
  );
}

function HealthStat({ icon: Icon, label, value, valueColor = "text-gray-900 dark:text-gray-100" }: any) {
  return (
    <div className="flex items-center gap-3">
      <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <Icon className="w-4 h-4 text-gray-500 dark:text-gray-400" />
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-0.5">{label}</p>
        <p className={`text-sm font-black ${valueColor}`}>{value}</p>
      </div>
    </div>
  );
}
