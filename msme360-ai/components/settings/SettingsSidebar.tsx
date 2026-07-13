"use client";

import React from "react";
import { 
  User, Briefcase, Palette, Bell, BrainCircuit, 
  Database, Shield, Info, HardDrive 
} from "lucide-react";

interface SettingsSidebarProps {
  activeSection: string;
  onSelect: (sectionId: string) => void;
}

export const SETTINGS_SECTIONS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "business", label: "Business", icon: Briefcase },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "ai", label: "AI & Gemini", icon: BrainCircuit },
  { id: "data", label: "Data Management", icon: Database },
  { id: "backup", label: "Backup & Restore", icon: HardDrive },
  { id: "security", label: "Security & Sessions", icon: Shield },
  { id: "about", label: "System & About", icon: Info },
];

export function SettingsSidebar({ activeSection, onSelect }: SettingsSidebarProps) {
  return (
    <nav className="space-y-1">
      {SETTINGS_SECTIONS.map((section) => {
        const isActive = activeSection === section.id;
        const Icon = section.icon;
        
        return (
          <button
            key={section.id}
            onClick={() => onSelect(section.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
              isActive 
                ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 shadow-sm" 
                : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-gray-200"
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-gray-400 dark:text-gray-500"}`} />
            {section.label}
          </button>
        );
      })}
    </nav>
  );
}
