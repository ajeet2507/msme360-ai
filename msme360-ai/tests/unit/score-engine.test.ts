// tests/unit/score-engine.test.ts
import { describe, expect, test } from 'vitest';
import {
  calculateGSTScore,
  calculateCashFlowScore,
  calculateRevenueScore,
  calculateUPIScore,
  calculateEPFOScore,
  determineRiskLevel,
  determineLoanEligibility,
  calculateOverallHealthScore,
} from '@/lib/score-engine';

describe('Score Engine Calculations', () => {
  test('calculateGSTScore normal', () => {
    const score = calculateGSTScore({ onTimeFilingRatio: 0.9, itcUtilizationRatio: 0.8 });
    // 0.9*60 + 0.8*40 = 54 + 32 = 86
    expect(score).toBe(86);
  });
  test('calculateGSTScore boundary >1', () => {
    const score = calculateGSTScore({ onTimeFilingRatio: 1.5, itcUtilizationRatio: 2 });
    expect(score).toBe(100);
  });
  test('calculateCashFlowScore normal', () => {
    const score = calculateCashFlowScore({ operatingCashFlowMargin: 0.1, debtServiceCoverageRatio: 1.5 });
    // margin normalized 0.1/0.2=0.5 => 30 points, dscr normalized 1.5/2=0.75 => 30 points, total 60
    expect(score).toBe(60);
  });
  test('calculateCashFlowScore zero', () => {
    const score = calculateCashFlowScore({ operatingCashFlowMargin: 0, debtServiceCoverageRatio: 0 });
    expect(score).toBe(0);
  });
  test('calculateRevenueScore normal', () => {
    const score = calculateRevenueScore({ yoyGrowthRate: 0.15, netProfitMargin: 0.1 });
    // growth normalized 0.15/0.2=0.75*50=38, profit 0.1/0.15=0.666*50=33, total 71
    expect(score).toBe(71);
  });
  test('calculateRevenueScore high', () => {
    const score = calculateRevenueScore({ yoyGrowthRate: 0.3, netProfitMargin: 0.2 });
    expect(score).toBe(100);
  });
  test('calculateUPIScore normal', () => {
    const score = calculateUPIScore({ monthlyTransactionVolume: 500000, creditToDebitRatio: 1 });
    // volume 0.5*50=25, ratio 1/1.5=0.666*50=33 total 58
    expect(score).toBe(58);
  });
  test('calculateUPIScore max', () => {
    const score = calculateUPIScore({ monthlyTransactionVolume: 2000000, creditToDebitRatio: 2 });
    expect(score).toBe(100);
  });
  test('calculateEPFOScore normal', () => {
    const score = calculateEPFOScore({ onTimePaymentRatio: 0.8, employeeRetentionRate: 0.9 });
    // 0.8*70=56, 0.9*30=27 total 83
    expect(score).toBe(83);
  });
  test('determineRiskLevel thresholds', () => {
    expect(determineRiskLevel(95)).toBe('Excellent');
    expect(determineRiskLevel(80)).toBe('Good');
    expect(determineRiskLevel(70)).toBe('Medium');
    expect(determineRiskLevel(50)).toBe('High Risk');
    expect(determineRiskLevel(30)).toBe('Critical');
  });
  test('determineLoanEligibility thresholds', () => {
    expect(determineLoanEligibility(85)).toBe('Eligible');
    expect(determineLoanEligibility(70)).toBe('Review Required');
    expect(determineLoanEligibility(60)).toBe('Not Eligible');
  });
  test('calculateOverallHealthScore integrates components', () => {
    const input = {
      gst: { onTimeFilingRatio: 0.9, itcUtilizationRatio: 0.9 },
      cashFlow: { operatingCashFlowMargin: 0.18, debtServiceCoverageRatio: 2 },
      revenue: { yoyGrowthRate: 0.18, netProfitMargin: 0.14 },
      upi: { monthlyTransactionVolume: 1500000, creditToDebitRatio: 1.4 },
      epfo: { onTimePaymentRatio: 0.95, employeeRetentionRate: 0.95 },
    };
    const result = calculateOverallHealthScore(input);
    expect(result.overallScore).toBeGreaterThanOrEqual(80);
    expect(['Excellent', 'Good']).toContain(result.riskLevel);
    expect(['Eligible', 'Review Required']).toContain(result.loanEligibility);
    expect(result.breakdown).toMatchObject({
      gst: expect.any(Number),
      cashFlow: expect.any(Number),
      revenue: expect.any(Number),
      upi: expect.any(Number),
      epfo: expect.any(Number),
    });
  });
});
