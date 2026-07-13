// TODO: Implement AIInsightsBanner component
// Purpose: Highlighted banner on the dashboard with top 3 AI recommendations
// Design:
//   - Collapsible panel (expanded by default, can minimize)
//   - Each recommendation: icon, title, 1-line description, "Learn More" link
//   - Priority color-coded: High=red chip, Medium=amber, Low=blue
//   - "Ask AI Coach" CTA button → navigates to /ai-coach with pre-filled prompt
//   - Shimmer skeleton while AI analysis is loading

"use client";

import type { Recommendation } from "@/types";

interface AIInsightsBannerProps {
  recommendations: Recommendation[];
  isLoading?: boolean;
}

export default function AIInsightsBanner({
  recommendations,
  isLoading = false,
}: AIInsightsBannerProps) {
  return (
    <div>
      {/* TODO: Replace with full AI Insights Banner UI */}
      {isLoading ? (
        <p>Loading insights...</p>
      ) : (
        <ul>
          {recommendations.map((r) => (
            <li key={r.id}>{r.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
