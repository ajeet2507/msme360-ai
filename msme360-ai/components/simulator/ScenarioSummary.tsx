"use client";

import React, { useState } from "react";
import type { SimulationResult } from "@/types/simulation";
import { Save, Printer, Share2, Download, Copy, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

interface ScenarioSummaryProps {
  result: SimulationResult;
  onSave: (name: string) => void;
}

export function ScenarioSummary({ result, onSave }: ScenarioSummaryProps) {
  const [name, setName] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  const { currentMetrics, simulatedMetrics } = result;
  
  const scoreDelta = simulatedMetrics.healthResult.overallScore - currentMetrics.healthResult.overallScore;

  const handleSave = () => {
    if (!name.trim()) {
      toast.error("Please enter a scenario name");
      return;
    }
    setIsSaving(true);
    onSave(name);
    setName("");
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleCopy = () => {
    const text = `Scenario Summary\nCurrent Score: ${currentMetrics.healthResult.overallScore}\nProjected: ${simulatedMetrics.healthResult.overallScore}\nDelta: ${scoreDelta > 0 ? '+' : ''}${scoreDelta}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePlaceholder = (action: string) => toast.success(`${action} will be available in the next release.`);

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-6 shadow-sm">
      <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-4">Scenario Summary</h3>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input 
          type="text" 
          placeholder="e.g., Aggressive Q4 Growth..." 
          value={name}
          onChange={e => setName(e.target.value)}
          className="flex-1 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center justify-center gap-2 px-6 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors shadow-sm disabled:opacity-50"
        >
          <Save className="w-4 h-4" /> Save Scenario
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">Score Difference</p>
          <p className={`text-xl font-black ${scoreDelta > 0 ? "text-emerald-500" : scoreDelta < 0 ? "text-red-500" : "text-gray-900 dark:text-white"}`}>
            {scoreDelta > 0 ? '+' : ''}{scoreDelta}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">Business Outlook</p>
          <p className={`text-xl font-bold ${scoreDelta > 0 ? "text-emerald-600" : "text-gray-700 dark:text-gray-300"}`}>
            {scoreDelta > 0 ? "Optimistic" : scoreDelta < 0 ? "Caution" : "Stable"}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-gray-100 dark:border-white/5 pt-4">
        <button onClick={handleCopy} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
          {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} {copied ? "Copied" : "Copy Summary"}
        </button>
        <button onClick={() => handlePlaceholder('Share Scenario')} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
          <Share2 className="w-3.5 h-3.5" /> Share
        </button>
        <button onClick={() => handlePlaceholder('Export PDF')} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
          <Download className="w-3.5 h-3.5" /> Export PDF
        </button>
      </div>
    </div>
  );
}
