// tests/unit/simulation-engine.test.ts
import { describe, expect, test } from 'vitest';
import { SimulationEngine } from '@/lib/simulation-engine';
import type { SimulationInput } from '@/types/simulation';

// Minimal mock of dependent engines using jest-like mocking via manual override
// Since we cannot modify source, we rely on actual implementations but provide simple inputs.

describe('SimulationEngine.evaluate', () => {
  test('maps UI input to score engine input correctly', () => {
    const input: SimulationInput = {
      gstCompliancePercent: 80,
      monthlyRevenue: 1000000,
      monthlyExpenses: 700000,
      monthlyCashFlow: 300000,
      upiTransactionVolume: 500000,
      digitalPaymentPercentage: 60,
      epfoEmployeeCount: 10,
      averageInvoiceCollectionDays: 30,
      businessVintageYears: 3,
    };
    const result = SimulationEngine.evaluate(input);
    // Verify healthResult overallScore is a number within 0-100
    expect(result.healthResult.overallScore).toBeGreaterThanOrEqual(0);
    expect(result.healthResult.overallScore).toBeLessThanOrEqual(100);
    // Verify loanResult contains expected fields
    expect(result.loanResult).toHaveProperty('eligibleProducts');
    expect(result.loanResult).toHaveProperty('estimatedAmount');
    expect(result.loanResult).toHaveProperty('confidenceScore');
  });

  test('handles zero revenue gracefully', () => {
    const input: SimulationInput = {
      gstCompliancePercent: 0,
      monthlyRevenue: 0,
      monthlyExpenses: 0,
      monthlyCashFlow: 0,
      upiTransactionVolume: 0,
      digitalPaymentPercentage: 0,
      epfoEmployeeCount: 0,
      averageInvoiceCollectionDays: 0,
      businessVintageYears: 0,
    };
    const result = SimulationEngine.evaluate(input);
    expect(result.healthResult.overallScore).toBe(0);
    expect(result.loanResult.eligibleProducts.length).toBe(0);
    expect(result.loanResult.approvalProbability).toBe('Low');
  });
});
