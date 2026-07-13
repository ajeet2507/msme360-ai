// TODO: Implement ComplianceRadarChart component
// Purpose: Radar/spider chart showing scores across all 5 dimensions at a glance
// Library: Recharts (RadarChart)
// Props:
//   - breakdown: ScoreBreakdown
//   - height?: number
// Design:
//   - 5 axes: GST, Cash Flow, Profitability, EPFO, UPI
//   - Filled polygon with semi-transparent fill
//   - Optional: overlay previous period's polygon in dashed style for comparison
//   - Color matches score band (green/blue/amber/red)

"use client";

import type { ScoreBreakdown } from "@/types";

interface ComplianceRadarChartProps {
  breakdown: ScoreBreakdown;
  previousBreakdown?: ScoreBreakdown;
  height?: number;
}

export default function ComplianceRadarChart({
  breakdown,
  height = 300,
}: ComplianceRadarChartProps) {
  return (
    <div style={{ height }}>
      {/* TODO: Replace with Recharts RadarChart */}
      <p>Compliance Radar Chart — {breakdown.dimensions.length} dimensions</p>
    </div>
  );
}
