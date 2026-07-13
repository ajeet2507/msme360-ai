// TODO: Implement ScoreTrendChart component
// Purpose: Line chart showing Financial Health Score trend over multiple reports
// Library: Recharts (LineChart with dots)
// Props:
//   - data: ScoreTrendPoint[]
//   - height?: number
// Design:
//   - X-axis: report dates
//   - Y-axis: score 0–100 with band color zones (shaded background)
//   - Single gradient line with animated draw-in on mount
//   - Reference lines at 80 (Excellent threshold) and 60 (Good threshold)
//   - Tooltip: show score + date + band label

"use client";

interface ScoreTrendPoint {
  date: string;
  score: number;
  reportId: string;
}

interface ScoreTrendChartProps {
  data: ScoreTrendPoint[];
  height?: number;
}

export default function ScoreTrendChart({ data, height = 250 }: ScoreTrendChartProps) {
  return (
    <div style={{ height }}>
      {/* TODO: Replace with Recharts LineChart */}
      <p>Score Trend Chart — {data.length} data points</p>
    </div>
  );
}
