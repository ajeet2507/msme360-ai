// TODO: Implement ScoreBreakdownCards component
// Purpose: Grid of 5 cards, one per scoring dimension
// Each card shows:
//   - Icon + dimension label (e.g. "GST Compliance")
//   - Score out of 100 (progress bar)
//   - Weight percentage (e.g. "25% weight")
//   - Delta vs last report (▲/▼ with color)
//   - Top insight (1 sentence from AIInsight[])
//   - Click → expand to show detailed insights

"use client";

import type { ScoreBreakdown } from "@/types";

interface ScoreBreakdownCardsProps {
  breakdown: ScoreBreakdown;
}

export default function ScoreBreakdownCards({ breakdown }: ScoreBreakdownCardsProps) {
  return (
    <div>
      {/* TODO: Replace with 5-card score breakdown grid */}
      <pre>{JSON.stringify(breakdown, null, 2)}</pre>
    </div>
  );
}
