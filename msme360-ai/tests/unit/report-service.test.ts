// tests/unit/report-service.test.ts
import { describe, expect, test, beforeEach } from 'vitest';
import { ReportService } from '@/lib/report-service';
import type { FinancialReport } from '@/types/report';

// Simple mock for localStorage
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
}

beforeEach(() => {
  // @ts-ignore
  global.window = { localStorage: new SimpleStorage(), dispatchEvent: vi.fn() } as any;
});

describe('ReportService', () => {
  test('getReports returns empty array when none stored', () => {
    expect(ReportService.getReports()).toEqual([]);
  });

  test('addReport stores report and updates isLatest flags', () => {
    const report1: FinancialReport = {
      id: 'r1',
      businessId: 'b1',
      name: 'Report 1',
      type: 'financial_health',
      version: 1,
      isLatest: true,
      isArchived: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      generatedAt: new Date().toISOString(),
      healthResult: { overallScore: 80, riskLevel: 'Good', loanEligibility: 'Eligible', breakdown: { gst: 80, cashFlow: 80, revenue: 80, upi: 80, epfo: 80 } },
      loanResult: { eligibleProducts: [], estimatedAmount: 0, confidenceScore: 0, approvalProbability: 'Low', requiredImprovements: [], recommendationReason: '' },
      // Additional required fields from FinancialReport type (mock minimal)
      assessmentDate: '',
      businessName: '',
      generatedBy: '',
      monthlyRevenue: 0,
      monthlyExpenses: 0,
      monthlyCashFlow: 0,
      gstCompliancePercent: 0,
      upiTransactionVolume: 0,
      epfoEmployeeCount: 0,
    };
    const report2 = { ...report1, id: 'r2', version: 2, isLatest: true };
    ReportService.addReport(report1);
    expect(ReportService.getReports()[0].isLatest).toBe(true);
    ReportService.addReport(report2);
    const all = ReportService.getReports();
    const latest = all.find(r => r.id === 'r2');
    const previous = all.find(r => r.id === 'r1');
    expect(latest?.isLatest).toBe(true);
    expect(previous?.isLatest).toBe(false);
  });

  test('duplicateReport creates new version and copies fields', () => {
    const base: FinancialReport = {
      id: 'r1',
      businessId: 'b1',
      name: 'Base',
      type: 'financial_health',
      version: 1,
      isLatest: true,
      isArchived: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      generatedAt: new Date().toISOString(),
      healthResult: { overallScore: 80, riskLevel: 'Good', loanEligibility: 'Eligible', breakdown: { gst: 80, cashFlow: 80, revenue: 80, upi: 80, epfo: 80 } },
      loanResult: { eligibleProducts: [], estimatedAmount: 0, confidenceScore: 0, approvalProbability: 'Low', requiredImprovements: [], recommendationReason: '' },
      assessmentDate: '',
      businessName: '',
      generatedBy: '',
      monthlyRevenue: 0,
      monthlyExpenses: 0,
      monthlyCashFlow: 0,
      gstCompliancePercent: 0,
      upiTransactionVolume: 0,
      epfoEmployeeCount: 0,
    };
    ReportService.addReport(base);
    ReportService.duplicateReport('r1');
    const reports = ReportService.getReports();
    expect(reports).toHaveLength(2);
    const dup = reports.find(r => r.name.includes('(Copy)'))!;
    expect(dup.version).toBe(2);
    expect(dup.isLatest).toBe(true);
    const original = reports.find(r => r.id === 'r1')!;
    expect(original.isLatest).toBe(false);
  });
});
