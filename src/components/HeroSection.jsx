import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function HeroSection() {
  const handleExploreTemplates = (e) => {
    e.preventDefault();
    const el = document.getElementById('templates');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F3F6FF] via-white to-white dark:from-[#081038] dark:via-[#050922] dark:to-[#050922] pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32 transition-colors duration-200"
    >
      {/* Precision Architectural Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(148,163,184,0.22)_1px,transparent_1px)] [background-size:24px_24px] opacity-40 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_60%,transparent_100%)]"
      />

      {/* Subtle Ambient Violet-Blue-Cyan Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[780px] h-[420px] bg-gradient-to-r from-[#7C3BFF]/14 via-[#268BFF]/14 to-[#38C8FF]/14 dark:from-[#7C3BFF]/25 dark:via-[#268BFF]/22 dark:to-[#38C8FF]/20 blur-3xl rounded-full"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-7">
          <div className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/8 border border-slate-200/90 dark:border-white/15 text-xs sm:text-sm font-semibold text-[#080D2B] dark:text-slate-100 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF]" />
            <span>ResuNova Career Studio</span>
          </div>

          <h1 className="animate-fade-up-delay-1 font-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight text-[#080D2B] dark:text-white leading-[1.08]">
            Your Next Opportunity Starts With a{' '}
            <span className="bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] bg-clip-text text-transparent">
              Better Resume.
            </span>
          </h1>

          <p className="animate-fade-up-delay-2 text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Create a professional, standout resume in minutes with beautiful
            templates, smart writing assistance, and effortless PDF downloads.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              to="/builder"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_12px_28px_-6px_rgba(38,139,255,0.45)] hover:shadow-[0_16px_34px_-6px_rgba(56,200,255,0.5)] hover:brightness-105 active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#268BFF]"
            >
              Build My Resume
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#templates"
              onClick={handleExploreTemplates}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-[#080D2B] dark:text-white bg-white dark:bg-white/8 border border-slate-200 dark:border-white/15 shadow-xs hover:border-[#268BFF]/50 hover:bg-slate-50/80 dark:hover:bg-white/14 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
            >
              Explore Templates
            </a>
          </div>

          {/* Trust Line & Capability Strip */}
          <div className="animate-fade-up-delay-3 pt-4 space-y-4">
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              Designed for students, freshers, and ambitious professionals.
            </p>
            <div className="inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-2.5 rounded-2xl bg-white/80 dark:bg-white/6 border border-slate-200/80 dark:border-white/10 shadow-2xs text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#7C3BFF]" />
                Guided Sections
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#268BFF]" />
                ATS-Friendly Layouts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#38C8FF]" />
                Instant PDF Export
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
