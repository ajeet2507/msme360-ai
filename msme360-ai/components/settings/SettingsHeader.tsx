"use client";

import React from "react";
import { Settings, Save, RotateCcw } from "lucide-react";

interface Props {
  hasUnsavedChanges: boolean;
  onSave: () => void;
  onDiscard: () => void;
}

export function SettingsHeader({ hasUnsavedChanges, onSave, onDiscard }: Props) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sticky top-0 bg-gray-50/80 dark:bg-[#0B1120]/80 backdrop-blur-xl z-30 py-4 border-b border-gray-200 dark:border-white/10 -mx-4 sm:-mx-8 px-4 sm:px-8">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30">
          <Settings className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-gray-100 tracking-tight">
            Settings & Control Center
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Manage your application preferences and enterprise configurations
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {hasUnsavedChanges && (
          <span className="text-sm font-semibold text-amber-500 flex items-center gap-2 mr-2" data-testid="settings-unsaved-indicator">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            Unsaved Changes
          </span>
        )}
        
        <button
          onClick={onDiscard}
          disabled={!hasUnsavedChanges}
          data-testid="settings-discard-btn"
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            hasUnsavedChanges 
              ? "text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 shadow-sm dark:bg-gray-800 dark:border-white/10 dark:text-gray-300 dark:hover:bg-gray-700" 
              : "text-gray-400 cursor-not-allowed opacity-50"
          }`}
        >
          <RotateCcw className="w-4 h-4" />
          Discard
        </button>
        
        <button
          onClick={onSave}
          disabled={!hasUnsavedChanges}
          data-testid="settings-save-btn"
          className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${
            hasUnsavedChanges 
              ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200 dark:shadow-none active:scale-95" 
              : "bg-gray-200 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed"
          }`}
        >
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>
    </div>
  );
}
