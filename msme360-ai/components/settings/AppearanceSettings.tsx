"use client";

import React from "react";
import { SettingsCard } from "./SettingsCard";
import { Palette, Moon, Sun, Monitor } from "lucide-react";
import type { AppearanceSettings } from "@/types/settings";

interface Props {
  data: AppearanceSettings;
  onChange: (updates: Partial<AppearanceSettings>) => void;
}

export function AppearanceSettingsCard({ data, onChange }: Props) {
  return (
    <SettingsCard id="appearance" title="Appearance" description="Customize how the application looks and feels." icon={Palette}>
      <div className="space-y-8">
        
        {/* Theme Selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">Theme Preference</label>
          <div className="grid grid-cols-3 gap-4">
            <ThemeOption 
              icon={Sun} label="Light Mode" 
              active={data.theme === "light"} 
              onClick={() => onChange({ theme: "light" })} 
            />
            <ThemeOption 
              icon={Moon} label="Dark Mode" 
              active={data.theme === "dark"} 
              onClick={() => onChange({ theme: "dark" })} 
            />
            <ThemeOption 
              icon={Monitor} label="System Match" 
              active={data.theme === "system"} 
              onClick={() => onChange({ theme: "system" })} 
            />
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-white/5">
          <Toggle 
            label="Compact Mode" 
            description="Reduce padding and margins to fit more data on screen." 
            checked={data.compactMode} 
            onChange={(c: boolean) => onChange({ compactMode: c })} 
          />
          <Toggle 
            label="Enable Animations" 
            description="Show smooth transitions and micro-interactions." 
            checked={data.animationToggle} 
            onChange={(c: boolean) => onChange({ animationToggle: c })} 
          />
        </div>
      </div>
    </SettingsCard>
  );
}

function ThemeOption({ icon: Icon, label, active, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
        active 
          ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400" 
          : "border-gray-200 dark:border-white/10 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:border-indigo-200 dark:hover:border-indigo-800/50"
      }`}
    >
      <Icon className={`w-6 h-6 ${active ? "text-indigo-500" : ""}`} />
      <span className="text-sm font-bold">{label}</span>
    </button>
  );
}

function Toggle({ label, description, checked, onChange }: any) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{label}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
          checked ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}
