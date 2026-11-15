// context/AuthProvider.tsx
"use client";

import React, { createContext, useEffect, useState, ReactNode } from "react";
import {
  AuthUser,
  login as firebaseLogin,
  logout as firebaseLogout,
  onAuthStateChangedListener,
  signInWithGoogle as firebaseGoogleSignIn,
  signup as firebaseSignup,
} from "@/lib/auth";

interface AuthContextProps {
  user: AuthUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isAuth, setIsAuth] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  // Listen to Firebase auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChangedListener((usr) => {
      console.log('Auth state changed, user:', usr ? usr.email : 'null');
      setUser(usr);
      setIsAuth(!!usr);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const runAuthAction = async (action: () => Promise<unknown>) => {
    setLoading(true);
    try {
      await action();
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const login = (email: string, password: string) =>
    runAuthAction(() => firebaseLogin(email, password));
  const signup = (email: string, password: string) =>
    runAuthAction(() => firebaseSignup(email, password));
  const signInWithGoogle = () =>
    runAuthAction(() => firebaseGoogleSignIn());

  const logout = async () => {
    console.log('Initiating logout...');
    await firebaseLogout();
    const keysToRemove = Object.keys(localStorage).filter((k) => {
      return k.startsWith("msme360_") || ["auth_token", "auth_user"].includes(k);
    });
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: isAuth, loading, login, signup, signInWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
