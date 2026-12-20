import { getApp, getApps, initializeApp, type FirebaseApp, type FirebaseOptions } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

export const EXPECTED_FIREBASE_PROJECT_ID = 'the-royal-rasoi-1b472';

function sanitizeEnvValue(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  let value = raw.trim();
  if (
    value.length >= 2 &&
    ((value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'")))
  ) {
    value = value.slice(1, -1).trim();
  }
  return value;
}

const requiredEnvVars = {
  VITE_FIREBASE_API_KEY: sanitizeEnvValue(import.meta.env.VITE_FIREBASE_API_KEY),
  VITE_FIREBASE_AUTH_DOMAIN: sanitizeEnvValue(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN),
  VITE_FIREBASE_PROJECT_ID: sanitizeEnvValue(import.meta.env.VITE_FIREBASE_PROJECT_ID),
  VITE_FIREBASE_STORAGE_BUCKET: sanitizeEnvValue(import.meta.env.VITE_FIREBASE_STORAGE_BUCKET),
  VITE_FIREBASE_MESSAGING_SENDER_ID: sanitizeEnvValue(
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID
  ),
  VITE_FIREBASE_APP_ID: sanitizeEnvValue(import.meta.env.VITE_FIREBASE_APP_ID),
} as const;

export const missingFirebaseEnvKeys: string[] = Object.entries(requiredEnvVars)
  .filter(([, value]) => value.length === 0)
  .map(([key]) => key);

export const isFirebaseConfigured = missingFirebaseEnvKeys.length === 0;
export const isExpectedFirebaseProject =
  requiredEnvVars.VITE_FIREBASE_PROJECT_ID === EXPECTED_FIREBASE_PROJECT_ID;

const measurementId = sanitizeEnvValue(import.meta.env.VITE_FIREBASE_MEASUREMENT_ID);
const databaseId = sanitizeEnvValue(import.meta.env.VITE_FIREBASE_DATABASE_ID);

const firebaseConfig: FirebaseOptions = {
  apiKey: requiredEnvVars.VITE_FIREBASE_API_KEY,
  authDomain: requiredEnvVars.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: requiredEnvVars.VITE_FIREBASE_PROJECT_ID,
  storageBucket: requiredEnvVars.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: requiredEnvVars.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: requiredEnvVars.VITE_FIREBASE_APP_ID,
  ...(measurementId ? { measurementId } : {}),
};

let firebaseApp: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  firebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(firebaseApp);
  db = databaseId ? getFirestore(firebaseApp, databaseId) : getFirestore(firebaseApp);
}

export { firebaseApp, auth, db };
