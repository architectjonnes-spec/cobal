'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  onAuthStateChanged,
  User,
  signOut as firebaseSignOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import Loading from '@/app/loading';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithEmail: (email: string, pass: string) => Promise<any>;
  signUpWithEmail: (email: string, pass: string) => Promise<any>;
  signInWithGoogle: () => Promise<any>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if auth object and onAuthStateChanged method exist
    if (auth && auth.onAuthStateChanged) {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        setUser(user);
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      // If auth is not initialized, stop loading and proceed with no user
      setLoading(false);
    }
  }, []);

  const signInWithEmail = (email: string, pass: string) => {
    if (!auth?.signInWithEmailAndPassword) return Promise.reject(new Error("Firebase not configured."));
    return signInWithEmailAndPassword(auth, email, pass);
  };
  
  const signUpWithEmail = (email: string, pass: string) => {
    if (!auth?.createUserWithEmailAndPassword) return Promise.reject(new Error("Firebase not configured."));
    return createUserWithEmailAndPassword(auth, email, pass);
  }
  
  const signInWithGoogle = () => {
    if (!auth?.signInWithPopup) return Promise.reject(new Error("Firebase not configured."));
      const provider = new GoogleAuthProvider();
      return signInWithPopup(auth, provider);
  }

  const signOut = () => {
    if (!auth?.signOut) return Promise.reject(new Error("Firebase not configured."));
    return firebaseSignOut(auth);
  };

  const value = {
    user,
    loading,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    signOut
  };

  if (loading) {
    return <Loading />;
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
