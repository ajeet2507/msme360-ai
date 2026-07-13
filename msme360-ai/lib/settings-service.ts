import type { ApplicationSettings, StorageStatistics } from "@/types/settings";
import { ReportService } from "@/lib/report-service";

const SETTINGS_STORAGE_KEY = "msme360_settings_v1";

const DEFAULT_SETTINGS: ApplicationSettings = {
  profile: {
    businessOwner: "Rajesh Mehta",
    businessName: "Mehta Traders & Co.",
    email: "rajesh.mehta@example.com",
    phone: "+91 98765 43210",
    gstNumber: "27AABCM1234D1Z5",
    pan: "AABCM1234D",
    industry: "Wholesale Trade",
    businessSize: "Medium Enterprise",
    location: "Mumbai, Maharashtra",
  },
  business: {
    currency: "INR",
    financialYear: "Apr - Mar",
    businessCategory: "B2B",
    defaultLoanType: "Working Capital",
    timezone: "Asia/Kolkata",
    language: "English",
  },
  appearance: {
    theme: "system",
    accentColor: "indigo",
    compactMode: false,
    animationToggle: true,
  },
  notifications: {
    assessmentComplete: true,
    reportGenerated: true,
    aiCoachAlerts: true,
    loanAlerts: true,
    systemNotifications: false,
    emailAlerts: false,
    pushNotifications: false,
  },
  ai: {
    geminiModel: "gemini-1.5-flash",
    temperature: 0.7,
    maximumTokens: 2048,
    recommendationStyle: "Professional",
  },
  security: {
    sessionTimeoutMinutes: 30,
    twoFactorEnabled: false,
  },
  backup: {
    lastBackupDate: null,
    lastBackupSizeKb: null,
  },
};

export class SettingsService {
  static getSettings(): ApplicationSettings {
    if (typeof window === "undefined") return DEFAULT_SETTINGS;
    try {
      const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (stored) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.error("Failed to parse settings", e);
    }
    return DEFAULT_SETTINGS;
  }

  static updateSettings(newSettings: ApplicationSettings): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(newSettings));
      window.dispatchEvent(new Event("msme360_settings_updated"));
    }
  }

  static resetSettings(): void {
    this.updateSettings(DEFAULT_SETTINGS);
  }

  // ── Data Management ─────────────────────────────────────────────────────────

  static exportData(target: "reports" | "settings" | "assessments" | "all"): void {
    let dataToExport: any = {};
    if (target === "settings" || target === "all") {
      dataToExport.settings = this.getSettings();
    }
    if (target === "reports" || target === "all" || target === "assessments") {
      dataToExport.reports = ReportService.getReports();
      // Assesssments and Reports are essentially the same underlying data structure in this app
    }

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `msme360_export_${target}_${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  static importData(file: File): Promise<void> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const parsed = JSON.parse(content);
          
          if (parsed.settings) {
            this.updateSettings(parsed.settings);
          }
          if (parsed.reports && Array.isArray(parsed.reports)) {
            ReportService.saveReports(parsed.reports);
          }
          resolve();
        } catch (error) {
          reject(new Error("Invalid backup file format"));
        }
      };
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsText(file);
    });
  }

  static clearCache(): void {
    if (typeof window !== "undefined") {
      // Don't clear local storage keys for reports/settings, just cache/session if we had any.
      // For this implementation, clearing AI insights might be considered cache.
      const reports = ReportService.getReports();
      const updated = reports.map(r => ({ ...r, aiInsights: undefined }));
      ReportService.saveReports(updated);
    }
  }

  static createBackup(): void {
    this.exportData("all");
    const settings = this.getSettings();
    settings.backup = {
      lastBackupDate: new Date().toISOString(),
      // Rough estimation of size
      lastBackupSizeKb: Math.round(JSON.stringify(ReportService.getReports()).length / 1024) + Math.round(JSON.stringify(settings).length / 1024),
    };
    this.updateSettings(settings);
  }

  // ── System Info ─────────────────────────────────────────────────────────────

  static getApplicationInfo() {
    return {
      version: "1.0.0-enterprise",
      buildNumber: "2026.07.09.1",
      hackathonName: "IDBI Innovate 2026",
      technologyStack: "Next.js 14, React 18, Tailwind CSS, TypeScript, Gemini AI",
      frameworkVersions: {
        next: "14.2.3",
        react: "18.3.1",
        tailwind: "3.4.3",
      },
      developerInformation: "Developed for MSME360 AI Banking Platform",
      license: "Enterprise Proprietary",
    };
  }

  static getStorageStatistics(): StorageStatistics {
    const reports = ReportService.getReports();
    const assessments = reports.filter(r => r.type !== "simulation");
    const simulations = reports.filter(r => r.type === "simulation");
    const lastAssessment = assessments.sort((a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime())[0];

    const reportsSize = typeof window !== "undefined" ? localStorage.getItem("msme360_reports_v1")?.length || 0 : 0;
    const settingsSize = typeof window !== "undefined" ? localStorage.getItem("msme360_settings_v1")?.length || 0 : 0;

    return {
      totalReports: reports.length,
      totalAssessments: assessments.length,
      totalSimulations: simulations.length,
      totalAIChats: 42, // Mock for now
      lastAssessmentDate: lastAssessment?.generatedAt || null,
      storageUsedKb: Math.round((reportsSize + settingsSize) / 1024),
    };
  }
}
