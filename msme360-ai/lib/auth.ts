// lib/auth.ts – Firebase authentication wrapper
import { auth } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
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

/** Create an account with email and password. */
export const signup = async (email: string, password: string): Promise<User> => {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  return cred.user;
};

/** Sign in with Google using Firebase's popup flow. */
export const signInWithGoogle = async (): Promise<User> => {
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
};

/** Convert Firebase auth failures to messages suitable for auth forms. */
export const getAuthErrorMessage = (error: unknown): string => {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String(error.code)
      : "";

  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "The email or password is incorrect.";
    case "auth/email-already-in-use":
      return "An account already exists for this email. Try signing in instead.";
    case "auth/weak-password":
      return "Choose a stronger password with at least 6 characters.";
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/popup-blocked":
      return "Your browser blocked the Google sign-in popup. Allow popups and try again.";
    case "auth/popup-closed-by-user":
      return "Google sign-in was closed before it finished.";
    case "auth/unauthorized-domain":
      return "This domain is not authorized for Firebase sign-in. Add it in Firebase Authentication settings.";
    case "auth/operation-not-allowed":
      return "This sign-in method is disabled. Enable it in Firebase Authentication settings.";
    default:
      return error instanceof Error ? error.message : "Authentication failed. Please try again.";
  }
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
