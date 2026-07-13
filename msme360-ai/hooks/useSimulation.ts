import { useState, useCallback, useEffect } from 'react';
import type { SimulationInput, SimulationResult, SavedScenario } from '@/types/simulation';
import { SimulationEngine } from '@/lib/simulation-engine';
import toast from 'react-hot-toast';

export function useSimulation(initialInput: SimulationInput) {
  const [baseInput] = useState<SimulationInput>(initialInput);
  const [currentInput, setCurrentInput] = useState<SimulationInput>(initialInput);
  
  // Results
  const [baseResult] = useState<SimulationResult>({
    currentMetrics: SimulationEngine.evaluate(initialInput),
    simulatedMetrics: SimulationEngine.evaluate(initialInput) // same initially
  });
  
  const [currentResult, setCurrentResult] = useState<SimulationResult>(baseResult);
  
  // States
  const [isSimulating, setIsSimulating] = useState(false);
  const [isImpactLoading, setIsImpactLoading] = useState(false);
  const [savedScenarios, setSavedScenarios] = useState<SavedScenario[]>([]);

  // Load scenarios from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('msme360_scenarios');
      if (stored) {
        setSavedScenarios(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load scenarios", e);
    }
  }, []);

  // Update simulation when input changes (with debounce)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSimulating(true);
      try {
        const simulatedMetrics = SimulationEngine.evaluate(currentInput);
        
        setCurrentResult(prev => ({
          ...prev,
          simulatedMetrics,
          // Clear impact analysis when inputs change, user has to request a new one
          impactAnalysis: undefined 
        }));
      } catch (e) {
        toast.error("Simulation failed to calculate.");
      } finally {
        setIsSimulating(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [currentInput]);

  const updateInput = useCallback((key: keyof SimulationInput, value: number) => {
    setCurrentInput(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetToBaseline = useCallback(() => {
    setCurrentInput(baseInput);
  }, [baseInput]);

  const generateImpactAnalysis = useCallback(async () => {
    setIsImpactLoading(true);
    try {
      const response = await fetch('/api/simulation-impact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          baseMetrics: baseResult.currentMetrics,
          simulatedMetrics: currentResult.simulatedMetrics
        })
      });
      
      if (!response.ok) throw new Error("Failed to generate impact analysis");
      
      const data = await response.json();
      setCurrentResult(prev => ({
        ...prev,
        impactAnalysis: data
      }));
      toast.success("AI Impact Analysis complete");
    } catch (e) {
      toast.error("Unable to generate AI insights.");
    } finally {
      setIsImpactLoading(false);
    }
  }, [baseResult, currentResult.simulatedMetrics]);

  const saveScenario = useCallback((name: string) => {
    const newScenario: SavedScenario = {
      id: crypto.randomUUID(),
      name,
      createdAt: new Date().toISOString(),
      input: currentInput,
      result: currentResult
    };

    const updated = [newScenario, ...savedScenarios];
    setSavedScenarios(updated);
    localStorage.setItem('msme360_scenarios', JSON.stringify(updated));
    toast.success(`Scenario "${name}" saved!`);
  }, [currentInput, currentResult, savedScenarios]);

  const loadScenario = useCallback((id: string) => {
    const scenario = savedScenarios.find(s => s.id === id);
    if (scenario) {
      setCurrentInput(scenario.input);
      setCurrentResult(scenario.result);
      toast.success(`Loaded "${scenario.name}"`);
    }
  }, [savedScenarios]);

  const deleteScenario = useCallback((id: string) => {
    const updated = savedScenarios.filter(s => s.id !== id);
    setSavedScenarios(updated);
    localStorage.setItem('msme360_scenarios', JSON.stringify(updated));
    toast.success("Scenario deleted");
  }, [savedScenarios]);

  return {
    baseInput,
    currentInput,
    baseResult,
    currentResult,
    isSimulating,
    isImpactLoading,
    savedScenarios,
    updateInput,
    resetToBaseline,
    generateImpactAnalysis,
    saveScenario,
    loadScenario,
    deleteScenario
  };
}
