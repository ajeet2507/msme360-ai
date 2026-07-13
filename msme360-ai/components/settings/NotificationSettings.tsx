"use client";

import React from "react";
import { SettingsCard } from "./SettingsCard";
import { Bell } from "lucide-react";
import type { NotificationSettings } from "@/types/settings";

interface Props {
  data: NotificationSettings;
  onChange: (updates: Partial<NotificationSettings>) => void;
}

export function NotificationSettingsCard({ data, onChange }: Props) {
  return (
    <SettingsCard id="notifications" title="Notifications" description="Control which alerts and updates you receive." icon={Bell}>
      <div className="space-y-6">
        
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">In-App Notifications</h4>
          <Toggle 
            label="Assessment Complete" 
            checked={data.assessmentComplete} 
            onChange={(c: boolean) => onChange({ assessmentComplete: c })} 
          />
          <Toggle 
            label="Report Generated" 
            checked={data.reportGenerated} 
            onChange={(c: boolean) => onChange({ reportGenerated: c })} 
          />
          <Toggle 
            label="AI Coach Alerts" 
            checked={data.aiCoachAlerts} 
            onChange={(c: boolean) => onChange({ aiCoachAlerts: c })} 
          />
          <Toggle 
            label="Loan Status Alerts" 
            checked={data.loanAlerts} 
            onChange={(c: boolean) => onChange({ loanAlerts: c })} 
          />
          <Toggle 
            label="System Updates" 
            checked={data.systemNotifications} 
            onChange={(c: boolean) => onChange({ systemNotifications: c })} 
          />
        </div>

        <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-white/5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">External Channels (Coming Soon)</h4>
          <Toggle 
            label="Email Alerts" 
            description="Receive important updates via email."
            checked={data.emailAlerts} 
            onChange={(c: boolean) => onChange({ emailAlerts: c })} 
          />
          <Toggle 
            label="Push Notifications" 
            description="Receive push notifications on your devices."
            checked={data.pushNotifications} 
            onChange={(c: boolean) => onChange({ pushNotifications: c })} 
          />
        </div>
      </div>
    </SettingsCard>
  );
}

function Toggle({ label, description, checked, onChange }: any) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{label}</p>
        {description && <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>}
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
