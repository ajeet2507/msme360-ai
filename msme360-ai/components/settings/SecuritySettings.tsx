"use client";

import React from "react";
import { SettingsCard } from "./SettingsCard";
import { Shield, Key, Smartphone, Laptop } from "lucide-react";
import type { SecuritySettings } from "@/types/settings";

interface Props {
  data: SecuritySettings;
  onChange: (updates: Partial<SecuritySettings>) => void;
}

export function SecuritySettingsCard({ data, onChange }: Props) {
  return (
    <SettingsCard id="security" title="Security & Sessions" description="Manage account security and active sessions." icon={Shield}>
      <div className="space-y-6">
        
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">
            Auto-Logout Session Timeout: {data.sessionTimeoutMinutes} minutes
          </label>
          <input 
            type="range" 
            min="5" 
            max="120" 
            step="5" 
            value={data.sessionTimeoutMinutes} 
            onChange={(e) => onChange({ sessionTimeoutMinutes: parseInt(e.target.value, 10) })}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        <div className="flex items-center justify-between py-4 border-t border-gray-100 dark:border-white/5">
          <div>
            <p className="text-sm font-bold text-gray-900 dark:text-gray-100">Two-Factor Authentication (2FA)</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Require an extra security code when logging in.</p>
          </div>
          <button
            type="button"
            onClick={() => onChange({ twoFactorEnabled: !data.twoFactorEnabled })}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              data.twoFactorEnabled ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                data.twoFactorEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="pt-4 border-t border-gray-100 dark:border-white/5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Active Sessions</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/40 rounded-xl">
              <div className="flex items-center gap-4">
                <Laptop className="w-5 h-5 text-indigo-500" />
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-gray-100">Windows PC · Chrome</p>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">Current Session</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl opacity-75">
              <div className="flex items-center gap-4">
                <Smartphone className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-gray-100">iPhone 14 · Safari</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Last active: 2 hours ago</p>
                </div>
              </div>
              <button className="text-xs font-bold text-red-600 hover:text-red-700 transition-colors">Revoke</button>
            </div>
          </div>
        </div>

      </div>
    </SettingsCard>
  );
}
