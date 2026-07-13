// context/AuthProvider.tsx
"use client";

import React, { createContext, useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { AuthUser, login as firebaseLogin, logout as firebaseLogout, getCurrentUser, onAuthStateChangedListener } from "@/lib/auth";
import { ROUTES } from "@/lib/routes";

interface AuthContextProps {
  user: AuthUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isAuth, setIsAuth] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();

  // Listen to Firebase auth state changes
  useEffect(() => {
    setLoading(true);
    const unsubscribe = onAuthStateChangedListener((usr) => {
      console.log('Auth state changed, user:', usr ? usr.email : 'null');
      setUser(usr);
      setIsAuth(!!usr);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      await firebaseLogin(email, password);
      console.log('Login request sent – awaiting Firebase auth state...');
    } catch (error) {
      console.error('Login error:', error);
      setLoading(false);
      throw error;
    }
  };

  const logout = async () => {
    console.log('Initiating logout...');
    await firebaseLogout();
    const keysToRemove = Object.keys(localStorage).filter((k) => {
      return k.startsWith("msme360_") || ["auth_token", "auth_user"].includes(k);
    });
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: isAuth, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
