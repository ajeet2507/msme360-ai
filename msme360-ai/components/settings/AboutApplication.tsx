"use client";

import React from "react";
import { SettingsCard } from "./SettingsCard";
import { Info, Code2 } from "lucide-react";

interface Props {
  appInfo: any;
}

export function AboutApplicationCard({ appInfo }: Props) {
  if (!appInfo) return null;

  return (
    <SettingsCard id="about" title="System & About" description="Application version and technical details." icon={Info}>
      <div className="space-y-6">
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <InfoItem label="Version" value={appInfo.version} />
          <InfoItem label="Build" value={appInfo.buildNumber} />
          <InfoItem label="Environment" value="Production (Local)" />
          <InfoItem label="License" value={appInfo.license} />
        </div>

        <div className="pt-6 border-t border-gray-100 dark:border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
              <Code2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">{appInfo.hackathonName}</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">{appInfo.developerInformation}</p>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400">
            <p className="font-semibold text-gray-900 dark:text-gray-300 mb-2">Tech Stack:</p>
            <p>{appInfo.technologyStack}</p>
            <div className="mt-2 flex gap-4">
              <span>Next.js v{appInfo.frameworkVersions.next}</span>
              <span>React v{appInfo.frameworkVersions.react}</span>
              <span>Tailwind v{appInfo.frameworkVersions.tailwind}</span>
            </div>
          </div>
        </div>

      </div>
    </SettingsCard>
  );
}

function InfoItem({ label, value }: { label: string, value: string }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">{label}</p>
      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{value}</p>
    </div>
  );
}
