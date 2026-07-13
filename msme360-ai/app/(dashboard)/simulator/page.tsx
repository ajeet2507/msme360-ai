"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Sliders,
  TrendingUp,
  TrendingDown,
  Minus,
  ShieldCheck,
  Banknote,
  BookmarkPlus,
  RefreshCcw,
  Loader2,
  ArrowRight,
  FlaskConical,
  FileBarChart2,
} from "lucide-react";
import { useSimulation } from "@/hooks/useSimulation";
import { useSimulationReport } from "@/hooks/useSimulationReport";
import { FinancialInputPanel } from "@/components/simulator/FinancialInputPanel";
import { ComparisonCards } from "@/components/simulator/ComparisonCards";
import { ComparisonChart } from "@/components/simulator/ComparisonChart";
import { ImpactAnalysis } from "@/components/simulator/ImpactAnalysis";
import { ScenarioSummary } from "@/components/simulator/ScenarioSummary";
import { ResetScenarioDialog } from "@/components/simulator/ResetScenarioDialog";
import { SimulationReportDialog } from "@/components/simulator/SimulationReportDialog";
import { deriveSimulationInput } from "@/lib/simulation-data";
import { SimulationEngine } from "@/lib/simulation-engine";
import toast from "react-hot-toast";

// ─── Smart KPI Banner ─────────────────────────────────────────────────────────

function SmartKPIBanner({ result }: { result: ReturnType<typeof useSimulation>["currentResult"] }) {
  const current = result.currentMetrics;
  const simulated = result.simulatedMetrics;

  const scoreDelta = simulated.healthResult.overallScore - current.healthResult.overallScore;
  const riskChanged = current.healthResult.riskLevel !== simulated.healthResult.riskLevel;
  const loanDelta = simulated.loanResult.estimatedAmount - current.loanResult.estimatedAmount;

  const formatCurrency = (v: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(v);

  const kpis = [
    {
      label: "Score Impact",
      value: scoreDelta === 0 ? "No Change" : `${scoreDelta > 0 ? "+" : ""}${scoreDelta} pts`,
      sub: scoreDelta > 0 ? "Improvement" : scoreDelta < 0 ? "Decline" : "No Change",
      color: scoreDelta > 0 ? "emerald" : scoreDelta < 0 ? "red" : "gray",
      icon: scoreDelta > 0 ? TrendingUp : scoreDelta < 0 ? TrendingDown : Minus,
    },
    {
      label: "Risk Shift",
      value: riskChanged ? `${current.healthResult.riskLevel} → ${simulated.healthResult.riskLevel}` : simulated.healthResult.riskLevel,
      sub: riskChanged ? (scoreDelta > 0 ? "Risk Reduced" : "Risk Increased") : "No Risk Change",
      color: riskChanged && scoreDelta > 0 ? "emerald" : riskChanged ? "red" : "gray",
      icon: ShieldCheck,
    },
    {
      label: "Loan Eligibility",
      value: formatCurrency(simulated.loanResult.estimatedAmount),
      sub: loanDelta !== 0 ? `${loanDelta > 0 ? "+" : ""}${formatCurrency(Math.abs(loanDelta))} ${loanDelta > 0 ? "increase" : "decrease"}` : "No Change",
      color: loanDelta > 0 ? "emerald" : loanDelta < 0 ? "red" : "gray",
      icon: Banknote,
    },
  ];

  const colorMap: Record<string, { bg: string; text: string; icon: string }> = {
    emerald: { bg: "bg-emerald-50 dark:bg-emerald-950/20", text: "text-emerald-700 dark:text-emerald-400", icon: "text-emerald-500" },
    red: { bg: "bg-red-50 dark:bg-red-950/20", text: "text-red-700 dark:text-red-400", icon: "text-red-500" },
    gray: { bg: "bg-gray-50 dark:bg-gray-800/50", text: "text-gray-700 dark:text-gray-300", icon: "text-gray-400" },
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {kpis.map((kpi) => {
        const colors = colorMap[kpi.color];
        const Icon = kpi.icon;
        return (
          <div
            key={kpi.label}
            className={`${colors.bg} rounded-2xl p-4 border border-transparent flex items-center gap-4 transition-all duration-300 animate-in fade-in zoom-in-95`}
          >
            <div className={`p-2.5 rounded-xl bg-white dark:bg-gray-900 shadow-sm ${colors.icon}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-0.5">
                {kpi.label}
              </p>
              <p className={`text-lg font-black leading-tight truncate ${colors.text}`}>{kpi.value}</p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">{kpi.sub}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SimulatorPage() {
  const router = useRouter();
  const initialInput = deriveSimulationInput();
  const [resetOpen, setResetOpen] = useState(false);
  const [scenarioNameForReport, setScenarioNameForReport] = useState("");
  const [showScenarioNameInput, setShowScenarioNameInput] = useState(false);

  const scenarioInputRef = useRef<HTMLInputElement>(null);

  if (!initialInput) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950 p-8">
        <div className="flex items-center justify-center w-20 h-20 rounded-3xl bg-indigo-100 dark:bg-indigo-900/30 mb-6">
          <FlaskConical className="w-10 h-10 text-indigo-500" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 dark:text-gray-100 mb-2">No Financial Assessment Found</h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-md text-center mb-8">
          Please upload your financial data first to use the What-if Simulator. The simulator requires an active assessment.
        </p>
        <Link
          href="/upload"
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-sm"
        >
          Go to Upload <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const {
    baseInput,
    currentInput,
    currentResult,
    isSimulating,
    isImpactLoading,
    savedScenarios,
    updateInput,
    resetToBaseline,
    generateImpactAnalysis,
    saveScenario,
    deleteScenario,
  } = useSimulation(initialInput);

  const {
    isGenerating,
    isGeneratingAI,
    generatedReport,
    generateSimulationReport,
    clearGeneratedReport,
  } = useSimulationReport();

  const baseResult = {
    currentMetrics: SimulationEngine.evaluate(baseInput),
    simulatedMetrics: SimulationEngine.evaluate(baseInput),
  };

  const hasChanges = JSON.stringify(currentInput) !== JSON.stringify(baseInput);

  const handleGenerateReport = () => {
    if (!showScenarioNameInput) {
      setShowScenarioNameInput(true);
      setTimeout(() => scenarioInputRef.current?.focus(), 100);
      return;
    }

    const name = scenarioNameForReport.trim() || "Custom Scenario";
    generateSimulationReport({
      scenarioName: name,
      scenarioId: crypto.randomUUID(),
      currentInput,
      result: currentResult,
    });
    setShowScenarioNameInput(false);
    setScenarioNameForReport("");
  };

  const handleGenerateAnother = () => {
    clearGeneratedReport();
    setShowScenarioNameInput(true);
    setTimeout(() => scenarioInputRef.current?.focus(), 100);
  };

  return (
    <div className="min-h-full bg-gray-50 dark:bg-gray-950">
      {/* Page Header */}
      <div className="sticky top-0 z-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-white/10 shadow-sm">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </Link>
            <div className="w-px h-5 bg-gray-200 dark:bg-white/10" />
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 shadow-sm">
                <Sliders className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-sm font-bold text-gray-900 dark:text-gray-100 leading-tight">
                  What-if Financial Simulator
                </h1>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">
                  Adjust metrics to see projected financial impact
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {hasChanges && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-800/40">
                ● Simulation Active
              </span>
            )}

            {/* Scenario name input (inline, shown before final confirm) */}
            {showScenarioNameInput && (
              <div className="flex items-center gap-2 animate-in slide-in-from-right-4 duration-200">
                <input
                  ref={scenarioInputRef}
                  type="text"
                  placeholder="Scenario name..."
                  value={scenarioNameForReport}
                  onChange={(e) => setScenarioNameForReport(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleGenerateReport();
                    if (e.key === "Escape") { setShowScenarioNameInput(false); setScenarioNameForReport(""); }
                  }}
                  className="px-3 py-1.5 text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-44"
                />
              </div>
            )}

            <button
              onClick={handleGenerateReport}
              disabled={isGenerating}
              data-testid="generate-simulation-report-btn"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
            >
              {isGenerating ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Generating...</>
              ) : (
                <><FileBarChart2 className="w-4 h-4" /> {showScenarioNameInput ? "Confirm & Generate" : "Generate Report"}</>
              )}
            </button>

            <button
              onClick={() => setResetOpen(true)}
              disabled={!hasChanges}
              data-testid="reset-simulation-btn"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <RefreshCcw className="w-4 h-4" /> Reset
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col xl:flex-row gap-6">

          {/* ── Left Panel: Inputs ── */}
          <div className="w-full xl:w-80 shrink-0 xl:sticky xl:top-24 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto">
            <FinancialInputPanel
              currentInput={currentInput}
              baseInput={baseInput}
              onUpdate={updateInput}
              onReset={() => setResetOpen(true)}
            />
          </div>

          {/* ── Right Panel: Results ── */}
          <div className="flex-1 space-y-6 min-w-0">

            {/* Smart KPI Banner */}
            <SmartKPIBanner result={currentResult} />

            {/* Comparison Cards */}
            <ComparisonCards result={{ currentMetrics: baseResult.currentMetrics, simulatedMetrics: currentResult.simulatedMetrics }} />

            {/* Chart */}
            <ComparisonChart result={{ currentMetrics: baseResult.currentMetrics, simulatedMetrics: currentResult.simulatedMetrics }} />

            {/* AI Impact Analysis */}
            <ImpactAnalysis
              result={currentResult}
              isLoading={isImpactLoading}
              onGenerate={generateImpactAnalysis}
            />

            {/* Scenario Summary */}
            <ScenarioSummary result={currentResult} onSave={saveScenario} />

            {/* Saved Scenarios */}
            {savedScenarios.length > 0 && (
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-6 shadow-sm">
                <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-4">Saved Scenarios</h3>
                <div className="space-y-3">
                  {savedScenarios.map((scenario) => (
                    <div
                      key={scenario.id}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-white/5"
                    >
                      <div>
                        <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{scenario.name}</p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                          Score: {scenario.result.simulatedMetrics.healthResult.overallScore}/100
                          · {new Date(scenario.createdAt).toLocaleDateString("en-IN")}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteScenario(scenario.id)}
                        className="text-xs font-semibold text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Reset Confirmation Dialog */}
      <ResetScenarioDialog
        isOpen={resetOpen}
        onConfirm={resetToBaseline}
        onCancel={() => setResetOpen(false)}
      />

      {/* Simulation Report Success Dialog */}
      {generatedReport && (
        <SimulationReportDialog
          report={generatedReport.report}
          isGeneratingAI={isGeneratingAI}
          onClose={clearGeneratedReport}
          onGenerateAnother={handleGenerateAnother}
        />
      )}
    </div>
  );
}
