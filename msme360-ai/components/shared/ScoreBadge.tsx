// TODO: Implement ScoreBadge shared component
// Purpose: Colored pill badge showing score band label
// Props:
//   - band: ScoreBand ("EXCELLENT" | "GOOD" | "FAIR" | "POOR")
//   - score?: number (show score number inside badge)
//   - size?: "sm" | "md"
// Color mapping:
//   EXCELLENT → emerald green
//   GOOD      → blue
//   FAIR      → amber
//   POOR      → red

import type { ScoreBand } from "@/types";

interface ScoreBadgeProps {
  band: ScoreBand;
  score?: number;
  size?: "sm" | "md";
}

const BAND_COLORS: Record<ScoreBand, string> = {
  EXCELLENT: "bg-emerald-100 text-emerald-800",
  GOOD:      "bg-blue-100 text-blue-800",
  FAIR:      "bg-amber-100 text-amber-800",
  POOR:      "bg-red-100 text-red-800",
};

export default function ScoreBadge({ band, score }: ScoreBadgeProps) {
  return (
    <span className={BAND_COLORS[band]}>
      {/* TODO: Replace with full styled badge */}
      {band}{score !== undefined ? ` (${score})` : ""}
    </span>
  );
}
