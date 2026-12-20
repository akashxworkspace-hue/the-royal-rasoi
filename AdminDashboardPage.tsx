import { useState } from 'react';
import { ArrowLeft, CalendarDays, Loader2, LogOut, ShieldCheck, UtensilsCrossed } from 'lucide-react';
import type { User } from 'firebase/auth';

interface AdminDashboardPageProps {
  user: User;
  onLogout: () => Promise<void>;
  onBackToWebsite: () => void;
}

function formatSignInTime(value?: string): string {
  if (!value) return 'Current session';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return 'Current session';
  return parsed.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function AdminDashboardPage({ user, onLogout, onBackToWebsite }: AdminDashboardPageProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');

  const handleLogoutClick = async () => {
    setLogoutError('');
    try {
      setIsLoggingOut(true);
      await onLogout();
    } catch {
      setLogoutError('Unable to sign out right now. Please try again.');
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory-50 text-espresso-900">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-40 border-b border-cream-300 bg-[#FFFFFF]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[74px] max-w-[1200px] items-center justify-between gap-6 px-6 md:px-10">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToWebsite();
            }}
            className="font-serif text-2xl font-semibold tracking-wide text-espresso-950 whitespace-nowrap shrink-0 transition-colors hover:text-gold-700"
          >
            The Royal Rasoi
          </a>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackToWebsite();
              }}
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-espresso-700 transition-colors hover:text-gold-700 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>View Website</span>
            </a>

            <button
              type="button"
              onClick={handleLogoutClick}
              disabled={isLoggingOut}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-cream-300 bg-ivory-50 px-4 text-sm font-medium text-espresso-900 transition-colors hover:border-gold-500 hover:bg-cream-100 hover:text-gold-700 disabled:pointer-events-none disabled:opacity-65 whitespace-nowrap shrink-0"
            >
              {isLoggingOut ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <LogOut className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{isLoggingOut ? 'Logging out…' : 'Log Out'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="mx-auto max-w-[1200px] px-6 py-12 md:px-10 md:py-16">
        <div className="border-b border-cream-300 pb-8">
          <p className="text-xs font-medium tracking-wider text-gold-700">Staff Workspace</p>
          <h1
            className="mt-2 font-serif font-medium leading-tight text-espresso-950"
            style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.1rem)' }}
          >
            Admin Dashboard
          </h1>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-espresso-500 md:text-[15px]">
            Welcome back. Your staff session is authenticated through Firebase. Use this workspace
            to prepare reservations and dining updates as database features are connected.
          </p>
        </div>

        {logoutError && (
          <p
            role="alert"
            className="mt-6 rounded-md border border-red-800/20 bg-red-50/90 px-4 py-3 text-sm text-red-900"
          >
            {logoutError}
          </p>
        )}

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Authenticated Account Card */}
          <section className="rounded-lg border border-cream-300/90 bg-[#FFFFFF] p-7 shadow-[0_18px_40px_-28px_rgba(42,33,26,0.16)]">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-cream-100 text-gold-700">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-serif text-2xl font-medium text-espresso-950">
              Admin Session
            </h2>
            <dl className="mt-4 space-y-3 border-t border-cream-200 pt-4 text-sm">
              <div>
                <dt className="text-xs text-espresso-500">Signed-in email</dt>
                <dd className="mt-0.5 break-all font-medium text-espresso-900">
                  {user.email || 'Authenticated user'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-espresso-500">Last sign-in</dt>
                <dd className="mt-0.5 tabular-nums text-espresso-700">
                  {formatSignInTime(user.metadata.lastSignInTime)}
                </dd>
              </div>
            </dl>
          </section>

          {/* Reservations Placeholder Card */}
          <section className="rounded-lg border border-cream-300/90 bg-[#FFFFFF] p-7 shadow-[0_18px_40px_-28px_rgba(42,33,26,0.16)]">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-cream-100 text-gold-700">
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-serif text-2xl font-medium text-espresso-950">
              Table Reservations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-espresso-500">
              Incoming dining bookings will appear here once the public reservation form is wired
              to Cloud Firestore with hardened security rules.
            </p>
            <p className="mt-5 border-t border-cream-200 pt-4 text-xs font-medium text-gold-700">
              Firestore rules unchanged
            </p>
          </section>

          {/* Menu Placeholder Card */}
          <section className="rounded-lg border border-cream-300/90 bg-[#FFFFFF] p-7 shadow-[0_18px_40px_-28px_rgba(42,33,26,0.16)]">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-cream-100 text-gold-700">
              <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-serif text-2xl font-medium text-espresso-950">
              Menu Management
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-espresso-500">
              Signature dishes and seasonal evening selections are currently served from your
              static catalog and can be connected to Firestore next.
            </p>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackToWebsite();
              }}
              className="mt-5 inline-flex items-center border-t border-cream-200 pt-4 text-xs font-medium text-gold-700 transition-colors hover:text-espresso-900"
            >
              Preview live menu on website
            </a>
          </section>
        </div>
      </main>
    </div>
  );
}
