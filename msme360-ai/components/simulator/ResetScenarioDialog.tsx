"use client";

import React from "react";
import { AlertTriangle, X } from "lucide-react";

interface ResetScenarioDialogProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ResetScenarioDialog({ isOpen, onConfirm, onCancel }: ResetScenarioDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-gray-900 w-[90vw] max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <button onClick={onCancel} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
              <X className="w-5 h-5" />
            </button>
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">Reset Simulator?</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            This will discard all your current what-if changes and return the inputs back to your latest assessment baseline. This action cannot be undone.
          </p>
          <div className="flex items-center gap-3 mt-8">
            <button 
              onClick={onCancel}
              className="flex-1 py-2.5 px-4 rounded-xl font-semibold text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={() => { onConfirm(); onCancel(); }}
              className="flex-1 py-2.5 px-4 rounded-xl font-semibold text-sm bg-red-600 text-white hover:bg-red-700 transition-colors shadow-sm"
            >
              Reset Inputs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
