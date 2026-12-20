import { FormEvent, useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { TextInputField } from './TextInputField';

export interface AdminLoginCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface AdminLoginPageProps {
  onBackToWebsite: () => void;
  /**
   * Plug-in point for future Firebase Authentication sign-in handler.
   * Example: signInWithEmailAndPassword(auth, email, password) with persistence
   * configured according to `rememberMe`.
   */
  onAuthenticate?: (credentials: AdminLoginCredentials) => Promise<void>;
}

export function AdminLoginPage({ onBackToWebsite, onAuthenticate }: AdminLoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [noticeMessage, setNoticeMessage] = useState<string>('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    setNoticeMessage('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (!password) {
      setErrorMessage('Please enter your password.');
      return;
    }

    if (!onAuthenticate) {
      // No fake authentication or hardcoded credentials: ready for Firebase Auth hookup.
      setNoticeMessage(
        'Sign-in is not yet active. Connect Firebase Authentication to enable admin access.'
      );
      return;
    }

    try {
      setIsSubmitting(true);
      await onAuthenticate({ email: trimmedEmail, password, rememberMe });
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to sign in. Please verify your credentials.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-ivory-50 px-5 py-12 text-espresso-900 sm:px-6">
      {/* Subtle warm radial depth on ivory canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(234,217,180,0.28),_transparent_62%)]"
      />

      <main className="relative z-10 w-full max-w-[440px]">
        {/* Brand lockup above card */}
        <BrandMark className="mb-8" />

        {/* Elevated white login card */}
        <section
          aria-labelledby="admin-login-heading"
          className="rounded-lg border border-cream-300/90 bg-[#FFFFFF] p-7 shadow-[0_24px_60px_-28px_rgba(42,33,26,0.18)] transition-shadow duration-300 hover:shadow-[0_28px_68px_-26px_rgba(42,33,26,0.22)] sm:p-10"
        >
          <div className="text-center">
            <h1
              id="admin-login-heading"
              className="font-serif text-[34px] font-medium leading-tight tracking-[-0.01em] text-espresso-950"
            >
              Admin Login
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-espresso-500">
              Sign in with your staff account to manage reservations and restaurant updates.
            </p>
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="mt-6 rounded-md border border-red-800/20 bg-red-50/90 px-4 py-3 text-sm text-red-900"
            >
              {errorMessage}
            </p>
          )}

          {noticeMessage && (
            <p
              role="status"
              className="mt-6 rounded-md border border-gold-400/50 bg-cream-100/85 px-4 py-3 text-sm text-espresso-700"
            >
              {noticeMessage}
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            <TextInputField
              id="admin-email"
              name="email"
              type="email"
              label="Email Address"
              autoComplete="email"
              placeholder="name@theroyalrasoi.in"
              required
              disabled={isSubmitting}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <TextInputField
              id="admin-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              label="Password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              disabled={isSubmitting}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              rightAdornment={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-espresso-500 transition-colors hover:bg-cream-100 hover:text-gold-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              }
            />

            <div className="flex items-center justify-between pt-0.5">
              <label
                htmlFor="admin-remember"
                className="inline-flex cursor-pointer select-none items-center gap-2.5 text-sm text-espresso-700"
              >
                <input
                  id="admin-remember"
                  type="checkbox"
                  checked={rememberMe}
                  disabled={isSubmitting}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-beige-300 accent-[#936d28] transition-colors focus-visible:ring-gold-500"
                />
                <span>Remember Me</span>
              </label>

              <span className="inline-flex items-center gap-1.5 text-xs text-espresso-400">
                <Lock className="h-3.5 w-3.5 text-gold-600/80" aria-hidden="true" />
                <span>Staff only</span>
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-gold-600 px-6 text-sm font-medium tracking-wide text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-700 hover:shadow-[0_14px_28px_-14px_rgba(147,109,40,0.75)] active:translate-y-0 disabled:pointer-events-none disabled:opacity-70"
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{isSubmitting ? 'Signing in…' : 'Login'}</span>
            </button>
          </form>
        </section>

        {/* Back to Website link */}
        <div className="mt-7 text-center">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToWebsite();
            }}
            className="group inline-flex items-center gap-2 text-sm font-medium text-espresso-700 transition-colors hover:text-gold-700"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to Website</span>
          </a>
        </div>
      </main>
    </div>
  );
}
