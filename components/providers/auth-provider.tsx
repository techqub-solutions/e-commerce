"use client";

import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react";

import { firebaseAuth, isFirebaseConfigured } from "@/lib/firebase";

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  configured: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firebaseAuth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(firebaseAuth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  async function signInWithEmail(email: string, password: string) {
    if (!firebaseAuth) {
      throw new Error("Firebase auth is not configured.");
    }

    await signInWithEmailAndPassword(firebaseAuth, email, password);
  }

  async function signUpWithEmail(email: string, password: string) {
    if (!firebaseAuth) {
      throw new Error("Firebase auth is not configured.");
    }

    await createUserWithEmailAndPassword(firebaseAuth, email, password);
  }

  async function signInWithGoogle() {
    if (!firebaseAuth) {
      throw new Error("Firebase auth is not configured.");
    }

    await signInWithPopup(firebaseAuth, new GoogleAuthProvider());
  }

  async function signOutUser() {
    if (!firebaseAuth) {
      return;
    }

    await signOut(firebaseAuth);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        configured: isFirebaseConfigured,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        signOutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
