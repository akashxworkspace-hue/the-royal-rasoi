import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { FirebaseError } from 'firebase/app';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  inMemoryPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import {
  auth,
  isExpectedFirebaseProject,
  isFirebaseConfigured,
  missingFirebaseEnvKeys,
} from '../lib/firebase';
import { getFriendlyAuthErrorMessage } from '../lib/authErrors';
import type { AdminLoginCredentials } from './AdminLoginPage';

interface AuthContextValue {
  user: User | null;
  isAuthReady: boolean;
  isConfigured: boolean;
  signInAdmin: (credentials: AdminLoginCredentials) => Promise<void>;
  signOutAdmin: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

function logDevAuthDiagnostic(stage: 'persistence' | 'sign-in', error: unknown): void {
  if (!import.meta.env.DEV) return;
  const code = error instanceof FirebaseError ? error.code : 'unknown-error';
  console.error(`[Firebase Auth:${stage}]`, {
    code,
    projectIdMatchesExpected: isExpectedFirebaseProject,
  });
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState<boolean>(() => !isFirebaseConfigured || !auth);

  useEffect(() => {
    if (!auth) {
      setIsAuthReady(true);
      setUser(null);
      return;
    }

    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        setUser(firebaseUser);
        setIsAuthReady(true);
      },
      (error) => {
        logDevAuthDiagnostic('persistence', error);
        setUser(null);
        setIsAuthReady(true);
      }
    );

    return unsubscribe;
  }, []);

  const signInAdmin = useCallback(async ({ email, password, rememberMe }: AdminLoginCredentials) => {
    if (!auth || !isFirebaseConfigured) {
      if (import.meta.env.DEV) {
        console.error('[Firebase Auth:config]', {
          code: 'config-incomplete',
          projectIdMatchesExpected: isExpectedFirebaseProject,
        });
      }
      const missingSummary =
        missingFirebaseEnvKeys.length > 0
          ? ` Missing environment variables: ${missingFirebaseEnvKeys.join(', ')}.`
          : '';
      throw new Error(`Firebase Authentication is not configured yet.${missingSummary}`);
    }

    // Isolate persistence errors so blocked iframe/browser storage falls back safely
    // to in-memory persistence instead of preventing authentication.
    try {
      await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
    } catch (persistenceError) {
      logDevAuthDiagnostic('persistence', persistenceError);
      try {
        await setPersistence(auth, inMemoryPersistence);
      } catch (fallbackError) {
        logDevAuthDiagnostic('persistence', fallbackError);
      }
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      logDevAuthDiagnostic('sign-in', error);
      throw new Error(getFriendlyAuthErrorMessage(error));
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    if (!auth) {
      setUser(null);
      return;
    }
    await signOut(auth);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthReady,
      isConfigured: isFirebaseConfigured,
      signInAdmin,
      signOutAdmin,
    }),
    [user, isAuthReady, signInAdmin, signOutAdmin]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return context;
}
