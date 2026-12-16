import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, LogOut, User } from 'lucide-react';
import { ResuNovaLogo } from './ResuNovaLogo';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { label: 'Home', hash: 'home' },
  { label: 'Features', hash: 'features' },
  { label: 'Templates', hash: 'templates' },
  { label: 'How It Works', hash: 'how-it-works' },
  { label: 'About', hash: 'about' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);

      if (location.pathname !== '/') return;
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.hash);
        if (el && el.offsetTop <= scrollPos) {
          current = item.hash;
        }
      }
      setActiveHash(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
    if (location.pathname === '/' && location.hash) {
      setActiveHash(location.hash.replace('#', ''));
    } else if (location.pathname === '/') {
      setActiveHash('home');
    } else {
      setActiveHash('');
    }
  }, [location.pathname, location.hash]);

  const handleSectionClick = (e, hash) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveHash(hash);

    if (location.pathname !== '/') {
      navigate(`/#${hash}`);
      return;
    }

    if (hash === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`no-print sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/88 dark:bg-[#050922]/90 backdrop-blur-lg border-b border-slate-200/80 dark:border-white/10 shadow-[0_6px_24px_-12px_rgba(8,13,43,0.12)] dark:shadow-[0_8px_28px_-12px_rgba(0,0,0,0.6)]'
          : 'bg-white/75 dark:bg-[#050922]/75 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-[78px] flex items-center justify-between gap-4"
      >
        {/* Top-left Logo */}
        <Link
          to="/"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault();
              setActiveHash('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF] rounded-lg py-1"
          aria-label="ResuNova Home"
        >
          <ResuNovaLogo variant="auto" size="md" />
        </Link>

        {/* Desktop Nav Links with Rich Hover & Active Highlight */}
        <div className="hidden lg:flex items-center gap-1.5">
          {NAV_LINKS.map((item) => {
            const isActive = location.pathname === '/' && activeHash === item.hash;
            return (
              <a
                key={item.hash}
                href={`/#${item.hash}`}
                onClick={(e) => handleSectionClick(e, item.hash)}
                className={`group relative px-4 py-2 rounded-xl text-[15px] font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF] ${
                  isActive
                    ? 'text-[#268BFF] dark:text-[#38D0FF] bg-gradient-to-r from-[#7C3BFF]/10 via-[#268BFF]/12 to-[#38C8FF]/12 dark:from-[#7C3BFF]/22 dark:via-[#268BFF]/20 dark:to-[#38C8FF]/20 shadow-[inset_0_0_0_1px_rgba(38,139,255,0.22)] dark:shadow-[inset_0_0_0_1px_rgba(56,200,255,0.3)]'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#268BFF] dark:hover:text-[#38D0FF] hover:bg-gradient-to-r hover:from-[#7C3BFF]/12 hover:via-[#268BFF]/14 hover:to-[#38C8FF]/16 dark:hover:from-[#7C3BFF]/25 dark:hover:via-[#268BFF]/22 dark:hover:to-[#38C8FF]/22 hover:shadow-[inset_0_0_0_1px_rgba(38,139,255,0.28)] dark:hover:shadow-[inset_0_0_0_1px_rgba(56,200,255,0.35)]'
                }`}
              >
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <ThemeToggle />
          {isAuthenticated ? (
            <>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-white/10 text-xs font-semibold text-[#060B28] dark:text-slate-100">
                <User className="w-3.5 h-3.5 text-[#268BFF] dark:text-[#38D0FF]" />
                {user?.name}
              </span>
              <Link
                to="/builder"
                className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl text-[14px] font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_6px_18px_-4px_rgba(38,139,255,0.45)] hover:brightness-105 transition-all"
              >
                Open Builder
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={logout}
                aria-label="Log out"
                title="Log out"
                className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-[15px] font-semibold text-[#060B28] dark:text-slate-100 hover:text-[#268BFF] dark:hover:text-[#38D0FF] hover:bg-gradient-to-r hover:from-[#7C3BFF]/10 hover:to-[#38C8FF]/14 dark:hover:from-[#7C3BFF]/22 dark:hover:to-[#38C8FF]/22 hover:shadow-[inset_0_0_0_1px_rgba(38,139,255,0.25)] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-[15px] font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_6px_18px_-4px_rgba(38,139,255,0.45)] hover:shadow-[0_10px_24px_-4px_rgba(56,200,255,0.55)] hover:brightness-105 active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#268BFF]"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Actions: Theme Toggle + Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center p-2 rounded-xl text-[#060B28] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-white dark:bg-[#080E30] border-t border-slate-200/80 dark:border-white/10 shadow-xl px-4 pt-3 pb-6 space-y-2"
        >
          <div className="space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = location.pathname === '/' && activeHash === item.hash;
              return (
                <a
                  key={item.hash}
                  href={`/#${item.hash}`}
                  onClick={(e) => handleSectionClick(e, item.hash)}
                  className={`block px-3.5 py-2.5 rounded-xl text-base font-semibold transition-all ${
                    isActive
                      ? 'text-[#268BFF] dark:text-[#38D0FF] bg-gradient-to-r from-[#7C3BFF]/12 to-[#38C8FF]/14'
                      : 'text-slate-700 dark:text-slate-200 hover:text-[#268BFF] dark:hover:text-[#38D0FF] hover:bg-gradient-to-r hover:from-[#7C3BFF]/10 hover:to-[#38C8FF]/12'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 flex flex-col gap-2.5">
            {isAuthenticated ? (
              <>
                <Link
                  to="/builder"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-md"
                >
                  Open Resume Builder
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="w-full text-center px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-600 dark:text-rose-400 border border-slate-200 dark:border-white/15 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors"
                >
                  Log Out ({user?.name})
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="w-full text-center px-4 py-2.5 rounded-xl text-sm font-semibold text-[#060B28] dark:text-slate-100 border border-slate-200 dark:border-white/15 hover:border-[#268BFF]/40 hover:bg-[#268BFF]/8 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-md"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
