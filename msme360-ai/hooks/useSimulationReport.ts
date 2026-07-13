import { useState, useCallback } from 'react';
import type { SimulationResult, SimulationInput } from '@/types/simulation';
import { generateReport } from '@/lib/report-generator';
import { ReportService } from '@/lib/report-service';
import type { FinancialReport, ReportAIInsights } from '@/types/report';

export interface GeneratedSimulationReport {
  report: FinancialReport;
  aiInsights: ReportAIInsights | null;
}

/**
 * Hook encapsulating all report generation logic for the Simulator.
 * The Simulator page MUST call this hook for report generation.
 * No direct localStorage or report-generator calls from the page component.
 *
 * Flow: Simulator → useSimulationReport → report-generator.ts → ReportService → localStorage
 */
export function useSimulationReport() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [generatedReport, setGeneratedReport] = useState<GeneratedSimulationReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  /**
   * Generates a Simulation Report from the current simulated metrics.
   * Saves via ReportService and triggers background AI generation.
   */
  const generateSimulationReport = useCallback(async (params: {
    scenarioName: string;
    scenarioId: string;
    currentInput: SimulationInput;
    result: SimulationResult;
  }) => {
    setIsGenerating(true);
    setError(null);
    setGeneratedReport(null);

    try {
      const { scenarioName, scenarioId, currentInput, result } = params;
      const { simulatedMetrics } = result;

      // ── Step 1: Build the FinancialReport via report-generator (no AI yet) ──
      const report = generateReport({
        reportType: 'simulation',
        simulationData: {
          scenarioId,
          scenarioName,
          metrics: {
            healthResult: simulatedMetrics.healthResult,
            loanResult: simulatedMetrics.loanResult,
            inputs: currentInput,
          },
        },
      });

      // ── Step 2: Persist via ReportService (only layer that touches storage) ──
      ReportService.addReport(report);
      setIsGenerating(false);

      // ── Step 3: Show success dialog immediately (before AI) ──
      setGeneratedReport({ report, aiInsights: null });

      // ── Step 4: Generate AI insights in the background ──
      setIsGeneratingAI(true);
      try {
        const originalMetrics = result.currentMetrics;
        const aiPayload = {
          scenarioName,
          businessName: report.businessName,
          original: {
            score: originalMetrics.healthResult.overallScore,
            riskLevel: originalMetrics.healthResult.riskLevel,
            loanEligibility: originalMetrics.healthResult.loanEligibility,
            estimatedLoan: originalMetrics.loanResult.estimatedAmount,
            gst: originalMetrics.healthResult.breakdown.gst,
            cashFlow: originalMetrics.healthResult.breakdown.cashFlow,
            revenue: originalMetrics.healthResult.breakdown.revenue,
            upi: originalMetrics.healthResult.breakdown.upi,
            epfo: originalMetrics.healthResult.breakdown.epfo,
          },
          simulated: {
            score: simulatedMetrics.healthResult.overallScore,
            riskLevel: simulatedMetrics.healthResult.riskLevel,
            loanEligibility: simulatedMetrics.healthResult.loanEligibility,
            estimatedLoan: simulatedMetrics.loanResult.estimatedAmount,
            gst: simulatedMetrics.healthResult.breakdown.gst,
            cashFlow: simulatedMetrics.healthResult.breakdown.cashFlow,
            revenue: simulatedMetrics.healthResult.breakdown.revenue,
            upi: simulatedMetrics.healthResult.breakdown.upi,
            epfo: simulatedMetrics.healthResult.breakdown.epfo,
          },
        };

        const res = await fetch('/api/simulation-report-ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(aiPayload),
        });

        if (res.ok) {
          const aiInsights: ReportAIInsights = await res.json();
          // Update report in storage with AI insights
          const updatedReport = { ...report, aiInsights };
          ReportService.updateReport(updatedReport);
          // Update state
          setGeneratedReport({ report: updatedReport, aiInsights });
        }
      } catch (aiError) {
        console.error('Background AI generation failed:', aiError);
        // Don't surface AI errors to the user — report is already saved
      } finally {
        setIsGeneratingAI(false);
      }
    } catch (err) {
      console.error('Report generation failed:', err);
      setError('Failed to generate the simulation report. Please try again.');
      setIsGenerating(false);
    }
  }, []);

  const clearGeneratedReport = useCallback(() => {
    setGeneratedReport(null);
    setError(null);
  }, []);

  return {
    isGenerating,
    isGeneratingAI,
    generatedReport,
    error,
    generateSimulationReport,
    clearGeneratedReport,
  };
}
