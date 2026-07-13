"use client";

import React, { useState, useEffect } from "react";
import { useSettings } from "@/hooks/useSettings";
import { SettingsHeader } from "@/components/settings/SettingsHeader";
import { SettingsSidebar } from "@/components/settings/SettingsSidebar";
import { ApplicationHealth } from "@/components/settings/ApplicationHealth";
import { ProfileSettingsCard } from "@/components/settings/ProfileSettings";
import { BusinessSettingsCard } from "@/components/settings/BusinessSettings";
import { AppearanceSettingsCard } from "@/components/settings/AppearanceSettings";
import { NotificationSettingsCard } from "@/components/settings/NotificationSettings";
import { AISettingsCard } from "@/components/settings/AISettings";
import { DataManagementCard } from "@/components/settings/DataManagement";
import { BackupRestoreCard } from "@/components/settings/BackupRestore";
import { SecuritySettingsCard } from "@/components/settings/SecuritySettings";
import { AboutApplicationCard } from "@/components/settings/AboutApplication";

export default function SettingsPage() {
  const {
    draftSettings,
    stats,
    appInfo,
    hasUnsavedChanges,
    updateDraftCategory,
    saveSettings,
    discardChanges,
    exportData,
    importData,
    clearCache,
    createBackup,
    resetToDefaults,
  } = useSettings();

  const [activeSection, setActiveSection] = useState("profile");

  const [isManualScroll, setIsManualScroll] = useState(false);

  useEffect(() => {
    if (!draftSettings) return;

    const sections = [
      "profile", "business", "appearance", "notifications",
      "ai", "data", "backup", "security", "about"
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScroll) return;
        
        // Find the visible section
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length > 0) {
          // If multiple are visible, pick the one closest to the top
          const topEntry = visibleEntries.reduce((prev, current) => {
            return (prev.boundingClientRect.top > current.boundingClientRect.top) ? prev : current;
          });
          setActiveSection(topEntry.target.id);
        }
      },
      {
        rootMargin: "-120px 0px -40% 0px",
        threshold: 0
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [draftSettings, isManualScroll]);

  const handleScrollTo = (id: string) => {
    setIsManualScroll(true);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
      
      // Reset manual scroll flag after scroll completes
      setTimeout(() => {
        setIsManualScroll(false);
      }, 1000); // 1s is usually enough for smooth scroll to finish
    }
  };

  if (!draftSettings) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1200px] mx-auto min-h-full">
      <SettingsHeader 
        hasUnsavedChanges={hasUnsavedChanges} 
        onSave={saveSettings} 
        onDiscard={discardChanges} 
      />

      <ApplicationHealth stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative pb-32">
        
        {/* Sidebar Nav */}
        <div className="hidden lg:block lg:col-span-3 sticky top-28">
          <SettingsSidebar activeSection={activeSection} onSelect={handleScrollTo} />
        </div>

        {/* Content Sections */}
        <div className="lg:col-span-9 space-y-8">
          <ProfileSettingsCard 
            data={draftSettings.profile} 
            onChange={(updates) => updateDraftCategory("profile", updates)} 
          />
          
          <BusinessSettingsCard 
            data={draftSettings.business} 
            onChange={(updates) => updateDraftCategory("business", updates)} 
          />
          
          <AppearanceSettingsCard 
            data={draftSettings.appearance} 
            onChange={(updates) => updateDraftCategory("appearance", updates)} 
          />
          
          <NotificationSettingsCard 
            data={draftSettings.notifications} 
            onChange={(updates) => updateDraftCategory("notifications", updates)} 
          />
          
          <AISettingsCard 
            data={draftSettings.ai} 
            onChange={(updates) => updateDraftCategory("ai", updates)} 
            onReset={resetToDefaults}
          />
          
          <DataManagementCard 
            onExport={exportData}
            onImport={importData}
            onClearCache={clearCache}
            onResetApp={resetToDefaults}
          />
          
          <BackupRestoreCard 
            data={draftSettings.backup}
            onCreateBackup={createBackup}
          />
          
          <SecuritySettingsCard 
            data={draftSettings.security} 
            onChange={(updates) => updateDraftCategory("security", updates)} 
          />
          
          <AboutApplicationCard appInfo={appInfo} />
        </div>
      </div>
    </div>
  );
}
