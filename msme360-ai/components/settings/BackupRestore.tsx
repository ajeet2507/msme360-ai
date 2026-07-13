"use client";

import React from "react";
import { SettingsCard } from "./SettingsCard";
import { HardDrive, CloudUpload } from "lucide-react";
import type { BackupMetadata } from "@/types/settings";

interface Props {
  data: BackupMetadata;
  onCreateBackup: () => void;
}

export function BackupRestoreCard({ data, onCreateBackup }: Props) {
  return (
    <SettingsCard id="backup" title="Backup & Restore" description="Create snapshots of your local data." icon={HardDrive}>
      <div className="space-y-6">
        
        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-5 border border-gray-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">Last Backup</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {data.lastBackupDate 
                ? new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(data.lastBackupDate))
                : "No backup created yet."}
            </p>
            {data.lastBackupSizeKb && (
              <p className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase mt-1">
                Size: {data.lastBackupSizeKb} KB
              </p>
            )}
          </div>
          
          <button onClick={onCreateBackup} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl shadow-sm transition-all active:scale-95 flex items-center gap-2 shrink-0">
            <CloudUpload className="w-4 h-4" />
            Create Backup Now
          </button>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400">
          Backups are generated as downloadable JSON files. Keep them in a secure location. To restore a backup, use the Import feature in the Data Management section.
        </p>

      </div>
    </SettingsCard>
  );
}
