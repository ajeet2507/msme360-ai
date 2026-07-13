export interface ProfileSettings {
  businessOwner: string;
  businessName: string;
  email: string;
  phone: string;
  gstNumber: string;
  pan: string;
  industry: string;
  businessSize: string;
  location: string;
  profilePictureUrl?: string;
}

export interface BusinessSettings {
  currency: string;
  financialYear: string;
  businessCategory: string;
  defaultLoanType: string;
  timezone: string;
  language: string;
}

export interface AppearanceSettings {
  theme: "light" | "dark" | "system";
  accentColor: string;
  compactMode: boolean;
  animationToggle: boolean;
}

export interface NotificationSettings {
  assessmentComplete: boolean;
  reportGenerated: boolean;
  aiCoachAlerts: boolean;
  loanAlerts: boolean;
  systemNotifications: boolean;
  emailAlerts: boolean;
  pushNotifications: boolean;
}

export interface AISettings {
  geminiModel: string;
  temperature: number;
  maximumTokens: number;
  recommendationStyle: "Professional" | "Balanced" | "Conservative";
}

export interface SecuritySettings {
  sessionTimeoutMinutes: number;
  twoFactorEnabled: boolean;
}

export interface BackupMetadata {
  lastBackupDate: string | null;
  lastBackupSizeKb: number | null;
}

export interface ApplicationSettings {
  profile: ProfileSettings;
  business: BusinessSettings;
  appearance: AppearanceSettings;
  notifications: NotificationSettings;
  ai: AISettings;
  security: SecuritySettings;
  backup: BackupMetadata;
}

export interface StorageStatistics {
  totalReports: number;
  totalAssessments: number;
  totalSimulations: number;
  totalAIChats: number;
  lastAssessmentDate: string | null;
  storageUsedKb: number;
}
