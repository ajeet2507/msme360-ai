// TODO: Implement Firebase Admin SDK initialization (server-side only)
// IMPORTANT: This file MUST only be imported in server-side code:
//   - API route handlers (app/api/**)
//   - Server Components (if needed)
//   - Never import in client components!
//
// Purpose: Verify Firebase ID tokens in API routes for authentication
//
// Environment variables required (server-side, no NEXT_PUBLIC_ prefix):
//   FIREBASE_ADMIN_PROJECT_ID
//   FIREBASE_ADMIN_CLIENT_EMAIL
//   FIREBASE_ADMIN_PRIVATE_KEY

// TODO: import { initializeApp, getApps, cert } from 'firebase-admin/app';
// TODO: import { getAuth } from 'firebase-admin/auth';
// TODO: import { getFirestore } from 'firebase-admin/firestore';

export const adminAuth = null;   // TODO: Replace with real Admin Auth instance
export const adminDb = null;     // TODO: Replace with real Admin Firestore instance

/**
 * TODO: Verify a Firebase ID token from the Authorization header
 * Usage in API routes:
 *   const token = request.headers.get('Authorization')?.replace('Bearer ', '');
 *   const decoded = await verifyIdToken(token);
 */
export async function verifyIdToken(
  _token: string
): Promise<{ uid: string; email: string } | null> {
  // TODO: Implement ID token verification using Firebase Admin SDK
  return null;
}
