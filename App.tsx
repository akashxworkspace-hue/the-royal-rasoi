import { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { AdminDashboardPage } from './components/AdminDashboardPage';
import { AdminLoginPage, type AdminLoginCredentials } from './components/AdminLoginPage';
import { AuthProvider, useAuth } from './components/AuthContext';
import { ContactSection } from './components/ContactSection';
import { FeaturedMenu } from './components/FeaturedMenu';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.replace(/\/+$/, '') || '/';
}

function AuthLoadingScreen() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory-50 px-6 text-espresso-700">
      <Loader2 className="h-6 w-6 animate-spin text-gold-600" aria-hidden="true" />
      <p className="mt-3 text-sm tracking-wide">Verifying session…</p>
    </div>
  );
}

function AppRoutes() {
  const [pathname, setPathname] = useState<string>(() => normalizePath(window.location.pathname));
  const { user, isAuthReady, signInAdmin, signOutAdmin } = useAuth();

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, replace = false) => {
    const normalized = normalizePath(to);
    if (normalizePath(window.location.pathname) !== normalized) {
      if (replace) {
        window.history.replaceState({}, '', normalized);
      } else {
        window.history.pushState({}, '', normalized);
      }
    }
    setPathname(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Redirect unauthenticated visitors away from /admin/dashboard,
  // and redirect already authenticated admins away from /admin/login.
  useEffect(() => {
    if (!isAuthReady) return;
    if (pathname === '/admin/dashboard' && !user) {
      navigate('/admin/login', true);
    } else if (pathname === '/admin/login' && user) {
      navigate('/admin/dashboard', true);
    }
  }, [isAuthReady, pathname, user, navigate]);

  const handleAdminLogin = useCallback(
    async (credentials: AdminLoginCredentials) => {
      await signInAdmin(credentials);
      navigate('/admin/dashboard', true);
    },
    [signInAdmin, navigate]
  );

  const handleLogout = useCallback(async () => {
    await signOutAdmin();
    navigate('/admin/login', true);
  }, [signOutAdmin, navigate]);

  useEffect(() => {
    if (pathname === '/admin/login' || pathname === '/admin/dashboard') return;

    const blocks = document.querySelectorAll('.reveal-block');
    if (typeof IntersectionObserver === 'undefined') {
      blocks.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    blocks.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  if (pathname === '/admin/login') {
    if (!isAuthReady || user) {
      return <AuthLoadingScreen />;
    }
    return (
      <AdminLoginPage
        onBackToWebsite={() => navigate('/')}
        onAuthenticate={handleAdminLogin}
      />
    );
  }

  if (pathname === '/admin/dashboard') {
    if (!isAuthReady || !user) {
      return <AuthLoadingScreen />;
    }
    return (
      <AdminDashboardPage
        user={user}
        onLogout={handleLogout}
        onBackToWebsite={() => navigate('/')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-ivory-50 text-espresso-900">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <FeaturedMenu />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
