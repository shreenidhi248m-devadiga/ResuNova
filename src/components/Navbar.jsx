import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { ResuNovaLogo } from './ResuNovaLogo';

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
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionClick = (e, hash) => {
    e.preventDefault();
    setMobileOpen(false);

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
          ? 'bg-white/88 backdrop-blur-lg border-b border-slate-200/80 shadow-[0_6px_24px_-12px_rgba(8,13,43,0.12)]'
          : 'bg-white/75 backdrop-blur-md border-b border-transparent'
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
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF] rounded-lg py-1"
          aria-label="ResuNova Home"
        >
          <ResuNovaLogo variant="dark" size="md" />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.hash}
              href={`/#${item.hash}`}
              onClick={(e) => handleSectionClick(e, item.hash)}
              className="px-4 py-2 rounded-lg text-[15px] font-medium text-slate-600 hover:text-[#060B28] hover:bg-slate-100/75 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 rounded-xl text-[15px] font-semibold text-[#060B28] hover:text-[#268BFF] hover:bg-slate-100/75 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
          >
            Log In
          </Link>
          <Link
            to="/signup"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-[15px] font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_6px_18px_-4px_rgba(38,139,255,0.45)] hover:shadow-[0_10px_24px_-4px_rgba(56,200,255,0.5)] hover:brightness-105 active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#268BFF]"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center p-2 rounded-xl text-[#080D2B] hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-white border-t border-slate-200/80 shadow-xl px-4 pt-3 pb-6 space-y-2"
        >
          <div className="space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.hash}
                href={`/#${item.hash}`}
                onClick={(e) => handleSectionClick(e, item.hash)}
                className="block px-3.5 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:text-[#080D2B] hover:bg-slate-100/80 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-200/80 flex flex-col gap-2.5">
            <Link
              to="/login"
              className="w-full text-center px-4 py-2.5 rounded-xl text-sm font-semibold text-[#080D2B] border border-slate-200 hover:bg-slate-50 transition-colors"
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
          </div>
        </div>
      )}
    </header>
  );
}
