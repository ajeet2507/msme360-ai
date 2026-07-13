// TODO: Implement useFinancialScore hook
// Purpose: Fetches and caches the user's latest Financial Health Score from Firestore
// Returns:
//   - score: FinancialHealthScore | null
//   - breakdown: ScoreBreakdown | null
//   - loading: boolean
//   - error: string | null
//   - refetch: () => void — manually trigger re-fetch
//
// Implementation notes:
//   - Query Firestore: reports/{userId} ordered by createdAt desc, limit 1
//   - Use onSnapshot for real-time updates while report is PROCESSING
//   - Cache in local state; only re-fetch if stale (> 1 hour old)

"use client";

import type { FinancialHealthScore, ScoreBreakdown } from "@/types";

export function useFinancialScore(_userId?: string) {
  // TODO: Implement financial score fetching hook
  return {
    score: null as FinancialHealthScore | null,
    breakdown: null as ScoreBreakdown | null,
    loading: false,
    error: null as string | null,
    refetch: () => { /* TODO */ },
  };
}
