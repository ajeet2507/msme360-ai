// lib/auth.ts – Firebase authentication wrapper
import { auth } from "@/lib/firebase";
import {
  signInWithEmailAndPassword,
  signOut,
  User,
  onAuthStateChanged,
} from "firebase/auth";

export type AuthUser = User;

/** Sign in with email and password.
 * Returns the Firebase User on success.
 */
export const login = async (email: string, password: string): Promise<User> => {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
};

/** Sign out the current user */
export const logout = async (): Promise<void> => {
  await signOut(auth);
};

/** Get the currently signed‑in user (or null) */
export const getCurrentUser = (): User | null => auth.currentUser;

/** Listen for authentication state changes */
export const onAuthStateChangedListener = (
  callback: (user: User | null) => void,
): (() => void) => {
  const unsubscribe = onAuthStateChanged(auth, callback);
  return unsubscribe;
};
