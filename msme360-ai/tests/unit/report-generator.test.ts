// tests/unit/report-generator.test.ts
import { describe, expect, test } from 'vitest';
import { generateReport } from '@/lib/report-generator';
import type { ReportType, FinancialReport } from '@/types/report';
import { ReportService } from '@/lib/report-service';

// Mock ReportService methods to avoid localStorage side effects
jest.mock('@/lib/report-service', () => {
  const reports: FinancialReport[] = [];
  return {
    ReportService: {
      getReports: () => reports,
      addReport: (r: FinancialReport) => { reports.push(r); },
    },
  };
});

describe('Report Generator', () => {
  test('generates a new report with correct version when none exist', () => {
    const report = generateReport({
      reportType: 'financial_health',
      existingReports: [],
    });
    expect(report.type).toBe('financial_health');
    expect(report.version).toBe(1);
    expect(report.id).toContain('report-financial_health-');
    expect(report.healthResult).toBeDefined();
  });

  test('increments version for same business and type', () => {
    const first = generateReport({ reportType: 'financial_health', existingReports: [] });
    const second = generateReport({
      reportType: 'financial_health',
      existingReports: [first],
    });
    expect(second.version).toBe(first.version + 1);
    expect(second.isLatest).toBe(true);
    expect(first.isLatest).toBe(false);
  });

  test('handles missing simulation data gracefully', () => {
    const report = generateReport({
      reportType: 'simulation',
      simulationData: undefined,
    });
    expect(report.type).toBe('simulation');
    expect(report.loanResult).toBeDefined();
    expect(report.healthResult).toBeDefined();
  });
});
