// TODO: Implement HealthScoreGauge component
// Purpose: Radial gauge / speedometer chart showing the overall Financial Health Score
// Library: Recharts (RadialBarChart) or custom SVG arc
// Props:
//   - score: number (0–100)
//   - previousScore?: number (show delta arrow)
//   - scoreBand: ScoreBand ("EXCELLENT" | "GOOD" | "FAIR" | "POOR")
//   - animated?: boolean (animate fill on mount)
// Design:
//   - Color-coded arc: red → amber → blue → green
//   - Large score number in center
//   - Band label below score ("Excellent", "Good", etc.)
//   - Delta badge (e.g. ▲ +5 vs last month) if previousScore provided

"use client";

import type { ScoreBand } from "@/types";

interface HealthScoreGaugeProps {
  score: number;
  previousScore?: number;
  scoreBand: ScoreBand;
  animated?: boolean;
}

export default function HealthScoreGauge({
  score,
  scoreBand,
}: HealthScoreGaugeProps) {
  return (
    <div>
      {/* TODO: Replace with Recharts RadialBarChart gauge */}
      <p>Score: {score} ({scoreBand})</p>
    </div>
  );
}
