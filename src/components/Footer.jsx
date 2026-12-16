import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ResuNovaLogo } from './ResuNovaLogo';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashLink = (e, hash) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/#${hash}`);
      return;
    }
    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="no-print bg-[#080D2B] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF] rounded-lg">
              <ResuNovaLogo variant="light" size="md" />
            </Link>
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              Your Experience. Your Future. Beautifully Presented.
            </p>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Smart Resume Builder &amp; Career Studio crafted for students, freshers, and ambitious professionals.
            </p>
          </div>

          {/* Link Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Product
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="/#features"
                    onClick={(e) => handleHashLink(e, 'features')}
                    className="hover:text-white transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="/#templates"
                    onClick={(e) => handleHashLink(e, 'templates')}
                    className="hover:text-white transition-colors"
                  >
                    Templates
                  </a>
                </li>
                <li>
                  <a
                    href="/#how-it-works"
                    onClick={(e) => handleHashLink(e, 'how-it-works')}
                    className="hover:text-white transition-colors"
                  >
                    How It Works
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Account
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/login" className="hover:text-white transition-colors">
                    Log In
                  </Link>
                </li>
                <li>
                  <Link to="/signup" className="hover:text-white transition-colors">
                    Sign Up
                  </Link>
                </li>
                <li>
                  <Link to="/builder" className="hover:text-white transition-colors">
                    Resume Builder
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Support
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-white transition-colors">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} ResuNova. All rights reserved.</p>
          <p>Smart Resume Builder &amp; Career Studio</p>
        </div>
      </div>
    </footer>
  );
}
