import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, ArrowLeft, CheckCircle2, Lock } from 'lucide-react';
import { ResuNovaLogo } from '../components/ResuNovaLogo';
import { ThemeToggle } from '../components/ThemeToggle';
import { useAuth } from '../context/AuthContext';

function getSafeRedirect(raw) {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//')) {
    return '/builder';
  }
  return raw;
}

function AuthShell({
  title,
  subtitle,
  notice,
  children,
  footerText,
  footerLinkText,
  footerLinkTo,
}) {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_rgba(124,59,255,0.22),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(56,200,255,0.24),_transparent_55%),linear-gradient(180deg,_#E4EBFF_0%,_#F3EFFF_55%,_#E6F4FF_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(124,59,255,0.3),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(56,200,255,0.25),_transparent_55%),linear-gradient(180deg,_#091240_0%,_#050922_100%)] flex flex-col justify-between px-4 py-8 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-md w-full mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#060B28] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to ResuNova
          </Link>
          <ThemeToggle />
        </div>

        <div className="bg-white dark:bg-[#0B1442] rounded-2xl border border-slate-200/90 dark:border-white/15 shadow-[0_20px_50px_-18px_rgba(38,139,255,0.18)] dark:shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65)] p-7 sm:p-9">
          <div className="mb-6">
            <ResuNovaLogo variant="auto" size="md" />
            <h1 className="font-display text-2xl font-bold text-[#060B28] dark:text-white mt-6">
              {title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">{subtitle}</p>
          </div>

          {notice && (
            <div
              role="status"
              className="mb-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-gradient-to-r from-[#7C3BFF]/10 via-[#268BFF]/10 to-[#38C8FF]/12 dark:from-[#7C3BFF]/20 dark:to-[#38C8FF]/20 border border-[#268BFF]/30 text-xs sm:text-[13px] font-medium text-[#060B28] dark:text-slate-100"
            >
              <Lock className="w-4 h-4 text-[#268BFF] dark:text-[#38D0FF] shrink-0 mt-0.5" />
              <span>{notice}</span>
            </div>
          )}

          {children}

          <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
            {footerText}{' '}
            <Link
              to={footerLinkTo}
              className="font-semibold text-[#268BFF] dark:text-[#38D0FF] hover:text-[#7C3BFF] transition-colors"
            >
              {footerLinkText}
            </Link>
          </p>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400 mt-8">
        Your Experience. Your Future. Beautifully Presented.
      </p>
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const rawRedirect = searchParams.get('redirect');
  const reason = searchParams.get('reason');
  const redirectTarget = getSafeRedirect(rawRedirect);

  const signupLink = rawRedirect
    ? `/signup?redirect=${encodeURIComponent(redirectTarget)}${reason ? `&reason=${encodeURIComponent(reason)}` : ''}`
    : '/signup';

  const noticeMessage =
    reason === 'login-required'
      ? 'Please log in first to use this template and build your resume.'
      : '';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || password.length < 6) {
      setError('Please enter your email and a password of at least 6 characters.');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      login({ email });
      setSubmitting(false);
      navigate(redirectTarget, { replace: true });
    }, 350);
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to continue editing and exporting your resumes."
      notice={noticeMessage}
      footerText="Don't have an account?"
      footerLinkText="Get started free"
      footerLinkTo={signupLink}
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="login-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/20"
          />
        </div>

        <div>
          <label htmlFor="login-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105 disabled:opacity-60 transition-all"
        >
          {submitting ? 'Signing in…' : 'Log In'}
          {!submitting && <ArrowRight className="w-4 h-4" />}
        </button>
      </form>
    </AuthShell>
  );
}

export function SignupPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const rawRedirect = searchParams.get('redirect');
  const reason = searchParams.get('reason');
  const redirectTarget = getSafeRedirect(rawRedirect);

  const loginLink = rawRedirect
    ? `/login?redirect=${encodeURIComponent(redirectTarget)}${reason ? `&reason=${encodeURIComponent(reason)}` : ''}`
    : '/login';

  const noticeMessage =
    reason === 'login-required'
      ? 'Create a free account or log in first to unlock the Resume Builder.'
      : '';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || password.length < 6) {
      setError('Please enter your full name, email, and a password of at least 6 characters.');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      signup({ name, email });
      setSubmitting(false);
      navigate(redirectTarget, { replace: true });
    }, 350);
  };

  return (
    <AuthShell
      title="Create your free account"
      subtitle="Start building a clear, standout resume in minutes."
      notice={noticeMessage}
      footerText="Already have an account?"
      footerLinkText="Log in"
      footerLinkTo={loginLink}
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="signup-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
            Full Name
          </label>
          <input
            id="signup-name"
            type="text"
            autoComplete="name"
            required
            placeholder="Aarav Mehta"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/20"
          />
        </div>

        <div>
          <label htmlFor="signup-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
            Email Address
          </label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/20"
          />
        </div>

        <div>
          <label htmlFor="signup-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
            Password
          </label>
          <div className="relative">
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              required
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-300 pt-0.5">
          <CheckCircle2 className="w-4 h-4 text-[#268BFF] shrink-0" />
          <span>Access all four templates and instant PDF export.</span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105 disabled:opacity-60 transition-all"
        >
          {submitting ? 'Creating account…' : 'Get Started'}
          {!submitting && <ArrowRight className="w-4 h-4" />}
        </button>
      </form>
    </AuthShell>
  );
}
