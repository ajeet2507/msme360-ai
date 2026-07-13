// tests/unit/history-service.test.ts
import { describe, expect, test, beforeEach } from 'vitest';
import { HistoryService } from '@/lib/history-service';
import type { ActivityEvent } from '@/types/history';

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

beforeEach(() => {
  // @ts-ignore
  global.window = { localStorage: new SimpleStorage(), dispatchEvent: vi.fn() } as any;
});

describe('HistoryService', () => {
  test('getActivityEvents returns empty array when no data', () => {
    const events = HistoryService.getActivityEvents();
    expect(events).toEqual([]);
  });

  test('logActivity stores event and respects cap', () => {
    for (let i = 0; i < 210; i++) {
      HistoryService.logActivity({
        type: 'assessment_generated',
        title: `Title ${i}`,
        description: `Desc ${i}`,
      });
    }
    const events = HistoryService.getActivityEvents();
    expect(events.length).toBe(200); // capped
    expect(events[0].title).toBe('Title 209'); // most recent first
  });

  test('clearActivityLog removes all events', () => {
    HistoryService.logActivity({
      type: 'assessment_generated',
      title: 'Temp',
      description: 'Tmp',
    });
    HistoryService.clearActivityLog();
    const events = HistoryService.getActivityEvents();
    expect(events).toEqual([]);
  });
});
