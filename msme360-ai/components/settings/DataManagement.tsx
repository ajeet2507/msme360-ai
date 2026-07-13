"use client";

import React, { useRef } from "react";
import { SettingsCard } from "./SettingsCard";
import { Database, Download, Upload, Trash2, AlertTriangle } from "lucide-react";

interface Props {
  onExport: (target: "reports" | "settings" | "assessments" | "all") => void;
  onImport: (file: File) => void;
  onClearCache: () => void;
  onResetApp: () => void;
}

export function DataManagementCard({ onExport, onImport, onClearCache, onResetApp }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImport(e.target.files[0]);
    }
  };

  return (
    <SettingsCard id="data" title="Data Management" description="Export, import, and manage your local data." icon={Database}>
      <div className="space-y-6">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button onClick={() => onExport("all")} className="flex flex-col items-start gap-2 p-4 rounded-xl border border-gray-200 dark:border-white/10 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all text-left">
            <Download className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">Export All Data</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">Download reports, assessments, and settings as JSON.</p>
            </div>
          </button>

          <button onClick={() => fileInputRef.current?.click()} className="flex flex-col items-start gap-2 p-4 rounded-xl border border-gray-200 dark:border-white/10 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all text-left">
            <Upload className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">Import Data</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">Restore from a previous JSON backup file.</p>
            </div>
            <input type="file" ref={fileInputRef} className="hidden" accept=".json" onChange={handleFileChange} />
          </button>
        </div>

        <div className="flex gap-4">
          <button onClick={() => onExport("reports")} className="px-4 py-2 text-sm font-semibold border border-gray-200 dark:border-white/10 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            Export Reports Only
          </button>
          <button onClick={() => onExport("settings")} className="px-4 py-2 text-sm font-semibold border border-gray-200 dark:border-white/10 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            Export Settings Only
          </button>
        </div>

        <div className="pt-6 border-t border-red-100 dark:border-red-900/30">
          <h4 className="text-sm font-bold text-red-600 dark:text-red-400 flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4" /> Danger Zone
          </h4>
          <div className="flex flex-wrap gap-4">
            <button onClick={onClearCache} className="px-4 py-2 text-sm font-semibold text-red-600 bg-red-50 dark:bg-red-900/20 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">
              Clear AI Cache
            </button>
            <button onClick={() => { if(window.confirm("Are you sure? This will delete all local data.")) onResetApp(); }} className="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-xl hover:bg-red-700 transition-colors flex items-center gap-2">
              <Trash2 className="w-4 h-4" /> Factory Reset
            </button>
          </div>
        </div>
      </div>
    </SettingsCard>
  );
}
