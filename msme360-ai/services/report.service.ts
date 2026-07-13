// TODO: Implement Firestore data access layer for reports
// Purpose: All Firestore CRUD operations for FinancialReport documents
// Keeps Firestore queries out of components and hooks

import type { FinancialReport } from "@/types";

// TODO: import { db } from '@/lib/firebase';
// TODO: import { collection, doc, getDoc, getDocs, addDoc, ... } from 'firebase/firestore';

/**
 * TODO: Create a new financial report document in Firestore
 * Returns the new report's ID
 */
export async function createReport(_userId: string): Promise<string> {
  // TODO: Implement report creation
  throw new Error("createReport — not yet implemented");
}

/**
 * TODO: Fetch a single report by ID
 */
export async function getReport(
  _userId: string,
  _reportId: string
): Promise<FinancialReport | null> {
  // TODO: Implement report fetching
  return null;
}

/**
 * TODO: Fetch all reports for a user, ordered by createdAt desc
 */
export async function getUserReports(_userId: string): Promise<FinancialReport[]> {
  // TODO: Implement user reports list
  return [];
}

/**
 * TODO: Update report with score + AI analysis results
 */
export async function updateReport(
  _reportId: string,
  _data: Partial<FinancialReport>
): Promise<void> {
  // TODO: Implement report update
  throw new Error("updateReport — not yet implemented");
}

/**
 * TODO: Delete a report (with confirmation guard)
 */
export async function deleteReport(_reportId: string): Promise<void> {
  // TODO: Implement report deletion
  throw new Error("deleteReport — not yet implemented");
}

/**
 * TODO: Subscribe to real-time report updates (while status is PROCESSING)
 * Returns unsubscribe function
 */
export function subscribeToReport(
  _reportId: string,
  _onUpdate: (report: FinancialReport) => void
): () => void {
  // TODO: Implement onSnapshot subscription
  return () => { /* unsubscribe */ };
}
