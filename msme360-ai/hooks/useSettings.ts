import { useState, useEffect, useCallback } from "react";
import type { ApplicationSettings, StorageStatistics } from "@/types/settings";
import { SettingsService } from "@/lib/settings-service";
import toast from "react-hot-toast";

export function useSettings() {
  const [settings, setSettings] = useState<ApplicationSettings | null>(null);
  const [stats, setStats] = useState<StorageStatistics | null>(null);
  const [appInfo, setAppInfo] = useState<any>(null);
  
  // Track unsaved changes
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [draftSettings, setDraftSettings] = useState<ApplicationSettings | null>(null);

  const sync = useCallback(() => {
    const current = SettingsService.getSettings();
    setSettings(current);
    setDraftSettings(current);
    setHasUnsavedChanges(false);
    setStats(SettingsService.getStorageStatistics());
    setAppInfo(SettingsService.getApplicationInfo());
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("msme360_settings_updated", sync);
    return () => window.removeEventListener("msme360_settings_updated", sync);
  }, [sync]);

  // Deep partial update of a specific category
  const updateDraftCategory = useCallback(<K extends keyof ApplicationSettings>(
    category: K,
    updates: Partial<ApplicationSettings[K]>
  ) => {
    setDraftSettings((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        [category]: {
          ...prev[category],
          ...updates,
        },
      };
    });
    setHasUnsavedChanges(true);
  }, []);

  const saveSettings = useCallback(async () => {
    if (!draftSettings) return;
    SettingsService.updateSettings(draftSettings);
    toast.success("Settings saved successfully");
    setHasUnsavedChanges(false);
  }, [draftSettings]);

  const discardChanges = useCallback(() => {
    if (!settings) return;
    setDraftSettings(settings);
    setHasUnsavedChanges(false);
    toast("Changes discarded", { icon: "↩️" });
  }, [settings]);

  const exportData = useCallback((target: "reports" | "settings" | "assessments" | "all") => {
    try {
      SettingsService.exportData(target);
      toast.success("Data exported successfully");
    } catch (e) {
      toast.error("Failed to export data");
    }
  }, []);

  const importData = useCallback(async (file: File) => {
    try {
      const toastId = toast.loading("Importing data...");
      await SettingsService.importData(file);
      toast.success("Data imported successfully", { id: toastId });
      sync(); // Refresh stats
    } catch (e: any) {
      toast.error(e.message || "Failed to import data");
    }
  }, [sync]);

  const clearCache = useCallback(() => {
    SettingsService.clearCache();
    toast.success("Cache cleared");
    sync();
  }, [sync]);

  const createBackup = useCallback(() => {
    SettingsService.createBackup();
    toast.success("Backup created successfully");
  }, []);

  const resetToDefaults = useCallback(() => {
    SettingsService.resetSettings();
    toast.success("Settings reset to defaults");
  }, []);

  return {
    settings,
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
  };
}
