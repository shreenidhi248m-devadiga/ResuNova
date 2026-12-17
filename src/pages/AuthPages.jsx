import { useId, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  FileDown,
  LayoutTemplate,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  Wand2,
} from 'lucide-react';
import { ResuNovaLogo } from '../components/ResuNovaLogo';
import { ThemeToggle } from '../components/ThemeToggle';
import { useAuth } from '../context/AuthContext';

const SAMPLE_LOGIN_ACCOUNT = {
  label: 'Demo Account',
  email: 'alex.morgan@resunova.app',
  password: 'ResuNova@2026',
  role: 'Product Designer',
};

const STUDIO_STATS = [
  {
    icon: LayoutTemplate,
    value: '4 Styles',
    label: 'ATS Templates',
  },
  {
    icon: FileDown,
    value: 'Instant',
    label: 'PDF Export',
  },
  {
    icon: ShieldCheck,
    value: 'Auto-Save',
    label: 'Local Drafts',
  },
];

function getSafeRedirect(raw) {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//')) {
    return '/dashboard';
  }
  return raw;
}

function StudioShowcasePanel({ mode }) {
  const isLogin = mode === 'login';
  const [starTrigger, setStarTrigger] = useState(0);

  return (
    <div className="relative hidden lg:flex lg:col-span-5 flex-col items-center justify-between text-center overflow-hidden bg-gradient-to-br from-[#070D33] via-[#0B154A] to-[#060B28] p-9 text-white">
      {/* Architectural Grid & Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(56,200,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,59,255,0.07)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_85%_80%_at_50%_45%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 w-72 h-72 rounded-full bg-[#7C3BFF]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 w-72 h-72 rounded-full bg-[#38C8FF]/25 blur-3xl"
      />

      {/* Top Pill */}
      <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] font-semibold tracking-wider text-cyan-200 uppercase">
        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#7C3BFF] to-[#38C8FF] animate-pulse" />
        ResuNova Career Studio
      </div>

      {/* Big Centered Logo Spotlight & Studio Summary */}
      <div className="relative z-10 my-6 flex flex-col items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-gradient-to-tr from-[#7C3BFF]/30 via-[#268BFF]/25 to-[#38C8FF]/30 blur-2xl"
        />
        <button
          type="button"
          onClick={() => setStarTrigger((count) => count + 1)}
          aria-label="Click to animate ResuNova star"
          className="relative cursor-pointer rounded-2xl p-2 active:scale-[0.98] transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38D0FF]/70"
        >
          <ResuNovaLogo
            variant="light"
            size="xl"
            layout="stacked"
            showTagline
            animateStar={isLogin}
            starTrigger={starTrigger}
          />
        </button>

        <h2 className="font-display text-xl font-bold tracking-tight text-white mt-6">
          {isLogin ? 'Welcome back to your workspace' : 'Launch your next opportunity'}
        </h2>
        <p className="text-xs text-slate-300/90 max-w-[270px] mt-1.5 leading-relaxed">
          {isLogin
            ? 'Craft, refine, and export recruiter-ready resumes with clean visual hierarchy.'
            : 'Build a standout, ATS-clean resume in minutes with smart guidance and live preview.'}
        </p>
      </div>

      {/* Balanced Stats Footer */}
      <div className="relative z-10 w-full">
        <div className="grid grid-cols-3 gap-2">
          {STUDIO_STATS.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="rounded-xl bg-white/[0.07] border border-white/12 backdrop-blur-md px-2.5 py-2.5 flex flex-col items-center"
            >
              <Icon className="w-4 h-4 text-[#38D0FF] mb-1" />
              <span className="text-xs font-bold text-white leading-tight">{value}</span>
              <span className="text-[10px] text-slate-300/85 mt-0.5">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InputField({
  id,
  label,
  type = 'text',
  icon: Icon,
  value,
  onChange,
  placeholder,
  autoComplete,
  list,
  required = false,
  trailing,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
      >
        {label}
      </label>
      <div className="relative group">
        {Icon && (
          <Icon className="pointer-events-none w-4 h-4 text-slate-400 group-focus-within:text-[#268BFF] dark:group-focus-within:text-[#38D0FF] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2" />
        )}
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          list={list}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full ${Icon ? 'pl-10' : 'pl-3.5'} ${trailing ? 'pr-11' : 'pr-3.5'} py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#070E34] border border-slate-200/90 dark:border-white/15 text-sm text-[#060B28] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all focus:bg-white dark:focus:bg-[#08103C] focus:outline-none focus:border-[#268BFF] focus:ring-4 focus:ring-[#268BFF]/15`}
        />
        {trailing}
      </div>
    </div>
  );
}

function AuthShell({
  mode = 'login',
  title,
  subtitle,
  notice,
  children,
  footerText,
  footerLinkText,
  footerLinkTo,
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_rgba(124,59,255,0.22),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(56,200,255,0.24),_transparent_55%),linear-gradient(180deg,_#E3EAFF_0%,_#F2EEFF_55%,_#E6F4FF_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(124,59,255,0.34),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(56,200,255,0.26),_transparent_55%),linear-gradient(180deg,_#081038_0%,_#050922_100%)] flex flex-col justify-between px-4 py-6 sm:px-6 lg:px-8 transition-colors duration-200">
      {/* Subtle Precision Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(38,139,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,59,255,0.05)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(56,200,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,59,255,0.05)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_85%_75%_at_50%_40%,#000_55%,transparent_100%)]"
      />

      <div className="relative z-10 max-w-5xl w-full mx-auto my-auto">
        {/* Top Navigation Row */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-md border border-slate-200/80 dark:border-white/15 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 shadow-sm hover:border-[#268BFF]/50 hover:text-[#060B28] dark:hover:text-white transition-all"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            Back to ResuNova
          </Link>
          <ThemeToggle />
        </div>

        {/* Elevated Split-Panel Card */}
        <div className="animate-fade-up-fast grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white/95 dark:bg-[#0B1442]/95 backdrop-blur-xl border border-white/80 dark:border-white/15 shadow-[0_28px_80px_-20px_rgba(38,139,255,0.28)] dark:shadow-[0_32px_80px_-18px_rgba(0,0,0,0.75)]">
          <StudioShowcasePanel mode={mode} />

          <div className="lg:col-span-7 relative p-7 sm:p-10 lg:p-11 flex flex-col justify-center">
            {/* Subtle Top Gradient Accent Line (visible on smaller screens) */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF]"
            />

            <div className="mb-6">
              <div className="flex items-center justify-between gap-3">
                <ResuNovaLogo variant="auto" size="md" animateStar={mode === 'login'} />
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-white/10 border border-indigo-200/70 dark:border-white/15 text-[11px] font-semibold text-[#268BFF] dark:text-[#38D0FF]">
                  <Sparkles className="w-3 h-3" />
                  {mode === 'login' ? 'Workspace Login' : 'Free Forever Plan'}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#060B28] dark:text-white mt-6">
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

            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
              <p className="text-slate-600 dark:text-slate-300">
                {footerText}{' '}
                <Link
                  to={footerLinkTo}
                  className="font-semibold text-[#268BFF] dark:text-[#38D0FF] hover:text-[#7C3BFF] transition-colors"
                >
                  {footerLinkText}
                </Link>
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Private & instant access
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="relative z-10 text-center text-xs text-slate-500 dark:text-slate-400 mt-6">
        Your Experience. Your Future. Beautifully Presented.
      </p>
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const emailDatalistId = useId();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [filled, setFilled] = useState(false);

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

  const isSampleSelected =
    filled &&
    email === SAMPLE_LOGIN_ACCOUNT.email &&
    password === SAMPLE_LOGIN_ACCOUNT.password;

  const handleAutofillSample = () => {
    setError('');
    setEmail(SAMPLE_LOGIN_ACCOUNT.email);
    setPassword(SAMPLE_LOGIN_ACCOUNT.password);
    setFilled(true);
  };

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
      mode="login"
      title="Welcome back"
      subtitle="Log in to continue editing and exporting your resumes."
      notice={noticeMessage}
      footerText="Don't have an account?"
      footerLinkText="Get started free"
      footerLinkTo={signupLink}
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-400/30 text-xs text-rose-700 dark:text-rose-200 font-medium"
          >
            {error}
          </div>
        )}

        {/* Quick Sample Autofill Option */}
        <div className="rounded-2xl bg-gradient-to-r from-[#7C3BFF]/[0.06] via-[#268BFF]/[0.06] to-[#38C8FF]/[0.08] dark:from-[#7C3BFF]/15 dark:via-[#268BFF]/15 dark:to-[#38C8FF]/15 border border-indigo-200/80 dark:border-white/15 px-3.5 py-2.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#060B28] dark:text-slate-100">
              <Wand2 className="w-3.5 h-3.5 text-[#7C3BFF] dark:text-[#38D0FF] shrink-0" />
              Quick Sample Autofill
            </span>
            <p className="text-xs text-slate-600 dark:text-slate-300 truncate mt-0.5">
              {SAMPLE_LOGIN_ACCOUNT.email}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAutofillSample}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              isSampleSelected
                ? 'bg-[#268BFF] text-white border-[#268BFF] shadow-sm'
                : 'bg-white/95 dark:bg-[#081038]/95 text-slate-700 dark:text-slate-100 border-slate-200/90 dark:border-white/15 hover:border-[#268BFF] hover:text-[#268BFF] dark:hover:text-[#38D0FF]'
            }`}
          >
            {isSampleSelected ? (
              <>
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>Filled</span>
              </>
            ) : (
              <>
                <Mail className="w-3.5 h-3.5 shrink-0 opacity-75" />
                <span>Autofill</span>
              </>
            )}
          </button>
        </div>

        <InputField
          id="login-email"
          label="Email Address"
          type="email"
          icon={Mail}
          autoComplete="email"
          list={emailDatalistId}
          required
          placeholder="Enter your email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <datalist id={emailDatalistId}>
          <option value={SAMPLE_LOGIN_ACCOUNT.email}>
            {SAMPLE_LOGIN_ACCOUNT.label} ({SAMPLE_LOGIN_ACCOUNT.role})
          </option>
        </datalist>

        <InputField
          id="login-password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          icon={Lock}
          autoComplete="current-password"
          required
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
        />

        <button
          type="submit"
          disabled={submitting}
          className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_12px_28px_-6px_rgba(38,139,255,0.48)] hover:shadow-[0_16px_34px_-6px_rgba(56,200,255,0.58)] hover:brightness-105 active:scale-[0.99] disabled:opacity-60 transition-all cursor-pointer"
        >
          {submitting ? 'Signing in…' : 'Log In to Studio'}
          {!submitting && (
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          )}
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
      mode="signup"
      title="Create your free account"
      subtitle="Start building a clear, standout resume in minutes."
      notice={noticeMessage}
      footerText="Already have an account?"
      footerLinkText="Log in"
      footerLinkTo={loginLink}
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-400/30 text-xs text-rose-700 dark:text-rose-200 font-medium"
          >
            {error}
          </div>
        )}

        <InputField
          id="signup-name"
          label="Full Name"
          type="text"
          icon={User}
          autoComplete="name"
          required
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <InputField
          id="signup-email"
          label="Email Address"
          type="email"
          icon={Mail}
          autoComplete="email"
          required
          placeholder="Enter your email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputField
          id="signup-password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          icon={Lock}
          autoComplete="new-password"
          required
          placeholder="Enter your password (at least 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
        />

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-300 pt-0.5">
          <CheckCircle2 className="w-4 h-4 text-[#268BFF] dark:text-[#38D0FF] shrink-0" />
          <span>Access all four templates and instant PDF export.</span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_12px_28px_-6px_rgba(38,139,255,0.48)] hover:shadow-[0_16px_34px_-6px_rgba(56,200,255,0.58)] hover:brightness-105 active:scale-[0.99] disabled:opacity-60 transition-all cursor-pointer"
        >
          {submitting ? 'Creating account…' : 'Get Started Free'}
          {!submitting && (
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          )}
        </button>
      </form>
    </AuthShell>
  );
}
