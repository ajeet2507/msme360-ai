"use client";

import React from "react";
import type { SimulationInput } from "@/types/simulation";
import { RotateCcw } from "lucide-react";

interface FinancialInputPanelProps {
  currentInput: SimulationInput;
  baseInput: SimulationInput;
  onUpdate: (key: keyof SimulationInput, value: number) => void;
  onReset: () => void;
}

export function FinancialInputPanel({ currentInput, baseInput, onUpdate, onReset }: FinancialInputPanelProps) {
  const hasChanges = JSON.stringify(currentInput) !== JSON.stringify(baseInput);

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-5 border-b border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-gray-800/50 flex items-center justify-between">
        <h3 className="font-bold text-gray-900 dark:text-gray-100">Financial Drivers</h3>
        <button 
          onClick={onReset}
          disabled={!hasChanges}
          data-testid="reset-financial-inputs-btn"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            hasChanges 
              ? "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 shadow-sm border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-gray-700" 
              : "opacity-50 cursor-not-allowed text-gray-400"
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="p-5 overflow-y-auto space-y-6">
        
        {/* Monthly Revenue */}
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Monthly Revenue</label>
            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{formatCurrency(currentInput.monthlyRevenue)}</span>
          </div>
          <input 
            type="range" 
            min={0} max={baseInput.monthlyRevenue * 3} step={10000}
            value={currentInput.monthlyRevenue} 
            onChange={(e) => onUpdate("monthlyRevenue", Number(e.target.value))}
            className="w-full accent-indigo-600"
            data-testid="slider-monthly-revenue"
          />
        </div>

        {/* Monthly Expenses */}
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Monthly Expenses</label>
            <span className="text-sm font-bold text-red-600 dark:text-red-400">{formatCurrency(currentInput.monthlyExpenses)}</span>
          </div>
          <input 
            type="range" 
            min={0} max={baseInput.monthlyRevenue * 2} step={10000}
            value={currentInput.monthlyExpenses} 
            onChange={(e) => onUpdate("monthlyExpenses", Number(e.target.value))}
            className="w-full accent-red-600"
            data-testid="slider-monthly-expenses"
          />
        </div>

        {/* Cash Flow */}
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Monthly Cash Flow</label>
            <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(currentInput.monthlyCashFlow)}</span>
          </div>
          <input 
            type="range" 
            min={-baseInput.monthlyRevenue} max={baseInput.monthlyRevenue} step={5000}
            value={currentInput.monthlyCashFlow} 
            onChange={(e) => onUpdate("monthlyCashFlow", Number(e.target.value))}
            className="w-full accent-emerald-600"
            data-testid="slider-monthly-cash-flow"
          />
        </div>

        <hr className="border-gray-200 dark:border-white/10" />

        {/* GST Compliance */}
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">GST Compliance</label>
            <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{currentInput.gstCompliancePercent}%</span>
          </div>
          <input 
            type="range" 
            min={0} max={100} step={1}
            value={currentInput.gstCompliancePercent} 
            onChange={(e) => onUpdate("gstCompliancePercent", Number(e.target.value))}
            className="w-full accent-indigo-600"
            data-testid="slider-gst-compliance"
          />
        </div>

        {/* UPI Volume */}
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">UPI Trans. Volume</label>
            <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{formatCurrency(currentInput.upiTransactionVolume)}</span>
          </div>
          <input 
            type="range" 
            min={0} max={baseInput.monthlyRevenue * 1.5} step={5000}
            value={currentInput.upiTransactionVolume} 
            onChange={(e) => onUpdate("upiTransactionVolume", Number(e.target.value))}
            className="w-full accent-indigo-600"
            data-testid="slider-upi-volume"
          />
        </div>

        {/* Digital Payment % */}
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Digital Payments</label>
            <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{currentInput.digitalPaymentPercentage}%</span>
          </div>
          <input 
            type="range" 
            min={0} max={100} step={1}
            value={currentInput.digitalPaymentPercentage} 
            onChange={(e) => onUpdate("digitalPaymentPercentage", Number(e.target.value))}
            className="w-full accent-indigo-600"
            data-testid="slider-digital-payments"
          />
        </div>

        <hr className="border-gray-200 dark:border-white/10" />

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-500">EPFO Count</label>
            <input 
              type="number" 
              min={0}
              value={currentInput.epfoEmployeeCount} 
              onChange={(e) => onUpdate("epfoEmployeeCount", Number(e.target.value))}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white"
              data-testid="input-epfo-count"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-500">Inv. Days</label>
            <input 
              type="number" 
              min={0}
              value={currentInput.averageInvoiceCollectionDays} 
              onChange={(e) => onUpdate("averageInvoiceCollectionDays", Number(e.target.value))}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white"
              data-testid="input-invoice-days"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
