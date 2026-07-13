// tests/unit/settings-service.test.ts
import { describe, expect, test, beforeEach, vi } from 'vitest';
import { SettingsService } from '@/lib/settings-service';
import type { ApplicationSettings } from '@/types/settings';

// Simple in-memory localStorage mock
class SimpleStorage {
  store: Record<string, string> = {};
  getItem(key: string) {
    return this.store[key] ?? null;
  }
  setItem(key: string, value: string) {
    this.store[key] = value;
  }
  removeItem(key: string) {
    delete this.store[key];
  }
  clear() {
    this.store = {};
  }
}

// Mock ReportService used by SettingsService.createBackup
vi.mock('@/lib/report-service', () => {
  const reports: any[] = [];
  return {
    ReportService: {
      getReports: () => reports,
    },
  };
});

beforeEach(() => {
  // @ts-ignore
  global.window = { localStorage: new SimpleStorage(), dispatchEvent: vi.fn() } as any;
});

describe('SettingsService', () => {
  test('getSettings returns default when none stored', () => {
    const settings = SettingsService.getSettings();
    expect(settings.profile.businessOwner).toBe('Rajesh Mehta');
  });

  test('updateSettings persists and merges with defaults', () => {
    const custom: Partial<ApplicationSettings> = {
      profile: { businessOwner: 'Alice', businessName: 'Alice Co', email: 'alice@example.com', phone: '+1 555', gstNumber: 'XX', pan: 'YY', industry: 'Tech', businessSize: 'Small', location: 'Delhi' },
    } as any;
    SettingsService.updateSettings(custom as ApplicationSettings);
    const stored = SettingsService.getSettings();
    expect(stored.profile.businessOwner).toBe('Alice');
    // unchanged defaults should still exist
    expect(stored.appearance.theme).toBe('system');
  });

  test('resetSettings restores defaults', () => {
    const custom: Partial<ApplicationSettings> = { appearance: { theme: 'dark', accentColor: 'red', compactMode: true, animationToggle: false } } as any;
    SettingsService.updateSettings(custom as ApplicationSettings);
    SettingsService.resetSettings();
    const reset = SettingsService.getSettings();
    expect(reset.appearance.theme).toBe('system');
    expect(reset.appearance.accentColor).toBe('indigo');
  });

  test('createBackup updates backup metadata', () => {
    const before = SettingsService.getSettings();
    SettingsService.createBackup();
    const after = SettingsService.getSettings();
    expect(after.backup.lastBackupDate).not.toBeNull();
    expect(after.backup.lastBackupSizeKb).toBeGreaterThan(0);
    // Ensure backup date is ISO string
    expect(() => new Date(after.backup.lastBackupDate!)).not.toThrow();
  });
});
