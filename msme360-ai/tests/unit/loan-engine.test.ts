// tests/unit/loan-engine.test.ts
import { describe, expect, test } from 'vitest';
import { LoanEngine } from '@/lib/loan-engine';

describe('LoanEngine.evaluate', () => {
  test('high risk returns no products and low confidence', () => {
    const result = LoanEngine.evaluate({
      overallScore: 30,
      gstCompliance: 20,
      revenueScore: 20,
      cashFlowScore: 20,
      upiScore: 20,
      epfoStability: 20,
      riskLevel: 'Critical',
      monthlyRevenue: 500000,
    });
    expect(result.eligibleProducts).toEqual([]);
    expect(result.confidenceScore).toBeLessThan(100);
    expect(result.approvalProbability).toBe('Low');
    expect(result.requiredImprovements.length).toBeGreaterThan(0);
  });

  test('eligible products when high scores', () => {
    const result = LoanEngine.evaluate({
      overallScore: 85,
      gstCompliance: 80,
      revenueScore: 80,
      cashFlowScore: 80,
      upiScore: 80,
      epfoStability: 80,
      riskLevel: 'Excellent',
      monthlyRevenue: 1000000,
    });
    expect(result.eligibleProducts.length).toBeGreaterThan(0);
    expect(result.estimatedAmount).toBeGreaterThanOrEqual(3000000);
    expect(['High', 'Medium', 'Low']).toContain(result.approvalProbability);
  });

  test('micro loan fallback when no products but not high risk', () => {
    const result = LoanEngine.evaluate({
      overallScore: 65,
      gstCompliance: 60,
      revenueScore: 60,
      cashFlowScore: 60,
      upiScore: 60,
      epfoStability: 60,
      riskLevel: 'Medium',
      monthlyRevenue: 200000,
    });
    expect(result.eligibleProducts.some(p => p.id === 'micro-1')).toBe(true);
    expect(result.estimatedAmount).toBeCloseTo(100000);
  });
});
