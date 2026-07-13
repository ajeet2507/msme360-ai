"use client";

import React from "react";
import { SettingsCard } from "./SettingsCard";
import { BrainCircuit } from "lucide-react";
import type { AISettings } from "@/types/settings";

interface Props {
  data: AISettings;
  onChange: (updates: Partial<AISettings>) => void;
  onReset: () => void;
}

export function AISettingsCard({ data, onChange, onReset }: Props) {
  return (
    <SettingsCard id="ai" title="AI & Gemini Configuration" description="Configure how MSME360 AI generates insights and recommendations." icon={BrainCircuit}>
      <div className="space-y-6">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Gemini Model</label>
            <select
              value={data.geminiModel}
              onChange={e => onChange({ geminiModel: e.target.value })}
              className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            >
              <option value="gemini-1.5-flash">Gemini 1.5 Flash (Fastest)</option>
              <option value="gemini-1.5-pro">Gemini 1.5 Pro (Most Capable)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Recommendation Style</label>
            <select
              value={data.recommendationStyle}
              onChange={e => onChange({ recommendationStyle: e.target.value as any })}
              className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            >
              <option value="Professional">Professional (Default)</option>
              <option value="Balanced">Balanced</option>
              <option value="Conservative">Conservative (Risk Averse)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">
            Temperature: {data.temperature}
          </label>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.1" 
            value={data.temperature} 
            onChange={(e) => onChange({ temperature: parseFloat(e.target.value) })}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>More Focused (0)</span>
            <span>More Creative (1)</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">
            Maximum Tokens: {data.maximumTokens}
          </label>
          <input 
            type="range" 
            min="256" 
            max="8192" 
            step="256" 
            value={data.maximumTokens} 
            onChange={(e) => onChange({ maximumTokens: parseInt(e.target.value, 10) })}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        <div className="pt-4 border-t border-gray-100 dark:border-white/5 flex justify-end">
          <button 
            onClick={onReset}
            className="px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-xl transition-colors"
          >
            Reset AI Preferences
          </button>
        </div>
      </div>
    </SettingsCard>
  );
}
