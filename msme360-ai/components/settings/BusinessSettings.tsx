"use client";

import React from "react";
import { SettingsCard } from "./SettingsCard";
import { Briefcase } from "lucide-react";
import type { BusinessSettings } from "@/types/settings";

interface Props {
  data: BusinessSettings;
  onChange: (updates: Partial<BusinessSettings>) => void;
}

export function BusinessSettingsCard({ data, onChange }: Props) {
  return (
    <SettingsCard id="business" title="Business Settings" description="Configure regional and business-specific preferences." icon={Briefcase}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Currency</label>
          <select
            value={data.currency}
            onChange={e => onChange({ currency: e.target.value })}
            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
          >
            <option value="INR">Indian Rupee (INR)</option>
            <option value="USD">US Dollar (USD)</option>
            <option value="EUR">Euro (EUR)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Financial Year</label>
          <select
            value={data.financialYear}
            onChange={e => onChange({ financialYear: e.target.value })}
            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
          >
            <option value="Apr - Mar">April - March (India)</option>
            <option value="Jan - Dec">January - December</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Business Category</label>
          <select
            value={data.businessCategory}
            onChange={e => onChange({ businessCategory: e.target.value })}
            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
          >
            <option value="B2B">B2B (Business to Business)</option>
            <option value="B2C">B2C (Business to Consumer)</option>
            <option value="D2C">D2C (Direct to Consumer)</option>
            <option value="Mixed">Mixed</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Default Loan Type</label>
          <select
            value={data.defaultLoanType}
            onChange={e => onChange({ defaultLoanType: e.target.value })}
            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
          >
            <option value="Working Capital">Working Capital</option>
            <option value="Term Loan">Term Loan</option>
            <option value="Equipment Finance">Equipment Finance</option>
            <option value="Mudra Loan">Mudra Loan</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Timezone</label>
          <select
            value={data.timezone}
            onChange={e => onChange({ timezone: e.target.value })}
            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
          >
            <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
            <option value="UTC">UTC</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">System Language</label>
          <select
            value={data.language}
            onChange={e => onChange({ language: e.target.value })}
            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
          >
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
            <option value="Marathi">Marathi</option>
          </select>
        </div>

      </div>
    </SettingsCard>
  );
}
