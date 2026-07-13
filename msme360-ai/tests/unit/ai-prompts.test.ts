// tests/unit/ai-prompts.test.ts
import { describe, expect, test } from 'vitest';
import {
  buildFinancialCoachSystemPrompt,
  buildReportAnalysisPrompt,
  buildSimulationReportPrompt,
} from '@/lib/ai-prompts';

describe('AI Prompts Builder', () => {
  test('buildFinancialCoachSystemPrompt includes user context', () => {
    const ctx = { businessName: 'Acme Corp', owner: 'John Doe' };
    const prompt = buildFinancialCoachSystemPrompt(ctx, undefined as any);
    expect(prompt).toContain('Acme Corp');
    expect(prompt).toContain('John Doe');
  });

  test('buildReportAnalysisPrompt returns JSON structure', () => {
    const data = { revenue: 1000000, profit: 200000 };
    const prompt = buildReportAnalysisPrompt(data, undefined as any);
    expect(prompt).toContain('"executiveSummary"');
    expect(prompt).toContain('"strengths"');
    expect(prompt).toContain('"weaknesses"');
    // Ensure no markdown code fences around JSON
    expect(prompt).not.toMatch(/```/);
  });

  test('buildSimulationReportPrompt formats scenario correctly', () => {
    const simData = {
      scenarioName: 'Optimistic Growth',
      businessName: 'Beta Ltd',
      original: {
        score: 70,
        riskLevel: 'Medium',
        loanEligibility: 'Review Required',
        estimatedLoan: 500000,
        gst: 70,
        cashFlow: 70,
        revenue: 70,
        upi: 70,
        epfo: 70,
      },
      simulated: {
        score: 85,
        riskLevel: 'Good',
        loanEligibility: 'Eligible',
        estimatedLoan: 800000,
        gst: 85,
        cashFlow: 85,
        revenue: 85,
        upi: 85,
        epfo: 85,
      },
    };
    const prompt = buildSimulationReportPrompt(simData);
    expect(prompt).toContain('Optimistic Growth');
    expect(prompt).toContain('Beta Ltd');
    expect(prompt).toContain('Score: 85/100');
    // Verify JSON structure presence
    expect(prompt).toContain('"executiveSummary"');
    expect(prompt).toContain('"strengths"');
  });
});
