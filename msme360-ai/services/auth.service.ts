// TODO: Implement Firebase Auth service layer
// Purpose: Wraps Firebase Auth SDK calls — clean interface for hooks and components
// All Firebase-specific code is isolated here (not scattered in hooks/components)

// TODO: import { auth } from '@/lib/firebase';
// TODO: import { signInWithPopup, GoogleAuthProvider, ... } from 'firebase/auth';

/**
 * TODO: Sign in with Google OAuth popup
 */
export async function signInWithGoogle(): Promise<void> {
  // TODO: Implement Google sign-in
  throw new Error("signInWithGoogle — not yet implemented");
}

/**
 * TODO: Sign in with email and password
 */
export async function signInWithEmailPassword(
  _email: string,
  _password: string
): Promise<void> {
  // TODO: Implement email/password sign-in
  throw new Error("signInWithEmailPassword — not yet implemented");
}

/**
 * TODO: Sign out current user
 */
export async function signOut(): Promise<void> {
  // TODO: Implement sign-out
  throw new Error("signOut — not yet implemented");
}

/**
 * TODO: Get current user's ID token for API authentication
 */
export async function getCurrentUserIdToken(): Promise<string | null> {
  // TODO: Implement ID token retrieval (auth.currentUser?.getIdToken())
  return null;
}
