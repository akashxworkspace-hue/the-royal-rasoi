import { FirebaseError } from 'firebase/app';

export function getFriendlyAuthErrorMessage(error: unknown): string {
  if (!(error instanceof FirebaseError)) {
    return 'Unable to sign in right now. Please try again in a moment.';
  }

  switch (error.code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email address or password. Please check your details and try again.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/missing-password':
      return 'Please enter your password.';
    case 'auth/user-disabled':
      return 'This admin account has been disabled. Please contact the site administrator.';
    case 'auth/too-many-requests':
      return 'Too many unsuccessful sign-in attempts. Please wait a few minutes before trying again.';
    case 'auth/network-request-failed':
      return 'Network error while connecting to the sign-in service. Check your connection and try again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not enabled for this Firebase project.';
    case 'auth/invalid-api-key':
    case 'auth/api-key-not-valid.-please-pass-a-valid-api-key.':
      return 'The Firebase API key appears invalid. Verify your VITE_FIREBASE_API_KEY value and key restrictions.';
    case 'auth/configuration-not-found':
      return 'Firebase Authentication configuration was not found for this project. Confirm Email/Password sign-in is enabled and the project settings match.';
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized for Firebase sign-in. Add this hostname under Firebase Console → Authentication → Settings → Authorized domains.';
    case 'auth/web-storage-unsupported':
    case 'auth/operation-not-supported-in-this-environment':
      return 'Browser storage is restricted in this window. Try enabling cookies/storage or opening the site in a normal tab.';
    case 'auth/internal-error':
      return 'Firebase encountered an internal sign-in error. Check that your Firebase configuration and browser connection are working, then try again.';
    case 'auth/app-deleted':
      return 'The Firebase app instance is no longer available. Please refresh the page and try again.';
    case 'auth/quota-exceeded':
      return 'The Firebase authentication request limit has been reached temporarily. Please try again later.';
    default:
      return 'Unable to sign in with those credentials. Please try again.';
  }
}
