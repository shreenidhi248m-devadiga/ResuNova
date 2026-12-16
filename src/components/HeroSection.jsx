import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, LayoutTemplate, FileDown, ShieldCheck } from 'lucide-react';

const HERO_HIGHLIGHTS = [
  {
    title: 'Guided Career Sections',
    subtitle: 'Structured forms for education, projects & skills',
    icon: Sparkles,
    badge: 'from-[#7C3BFF] to-[#5B5BFF]',
  },
  {
    title: 'ATS-Clean Templates',
    subtitle: 'Modern, classic & creative layouts ready to customize',
    icon: LayoutTemplate,
    badge: 'from-[#268BFF] to-[#38BDF8]',
  },
  {
    title: 'Instant PDF Export',
    subtitle: 'Print-sharp formatting with live side-by-side preview',
    icon: FileDown,
    badge: 'from-[#7C3BFF] via-[#268BFF] to-[#38C8FF]',
  },
];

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
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_rgba(124,59,255,0.24),_transparent_55%),radial-gradient(ellipse_at_top_right,_rgba(56,200,255,0.28),_transparent_55%),linear-gradient(180deg,_#DDE4FF_0%,_#EBF2FF_55%,_#E9F3FF_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(124,59,255,0.36),_transparent_55%),radial-gradient(ellipse_at_top_right,_rgba(56,200,255,0.3),_transparent_55%),linear-gradient(180deg,_#0A1447_0%,_#060B28_72%,_#050922_100%)] pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-26 lg:pb-30 transition-colors duration-200"
    >
      {/* Precision Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(38,139,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,59,255,0.06)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(56,200,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,59,255,0.06)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_55%,transparent_100%)]"
      />

      {/* Shaded Ambient Gradient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[12%] w-[420px] h-[340px] rounded-full bg-[#7C3BFF]/20 dark:bg-[#7C3BFF]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-[10%] w-[420px] h-[340px] rounded-full bg-[#38C8FF]/22 dark:bg-[#38C8FF]/24 blur-3xl"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-7">
          {/* Shaded Eyebrow Pill */}
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 dark:bg-white/10 backdrop-blur-md border border-indigo-200/80 dark:border-white/15 text-xs sm:text-sm font-semibold text-[#060B28] dark:text-slate-100 shadow-[0_6px_20px_-6px_rgba(38,139,255,0.25)]">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF]" />
            <span>ResuNova Career Studio</span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up-delay-1 font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-tight text-[#060B28] dark:text-white leading-[1.08] max-w-4xl mx-auto">
            Your Next Opportunity Starts With a{' '}
            <span className="bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] bg-clip-text text-transparent">
              Better Resume.
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="animate-fade-up-delay-2 text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Create a professional, standout resume in minutes with beautiful
            templates, smart writing assistance, and effortless PDF downloads.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-1">
            <Link
              to="/builder"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7.5 py-4 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_14px_32px_-6px_rgba(38,139,255,0.5)] hover:shadow-[0_18px_38px_-6px_rgba(56,200,255,0.58)] hover:brightness-105 active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#268BFF]"
            >
              Build My Resume
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#templates"
              onClick={handleExploreTemplates}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7.5 py-4 rounded-xl text-sm sm:text-base font-semibold text-[#060B28] dark:text-white bg-white/90 dark:bg-white/10 backdrop-blur-md border border-indigo-200/80 dark:border-white/15 shadow-[0_8px_22px_-8px_rgba(6,11,40,0.12)] hover:border-[#268BFF]/55 hover:bg-white dark:hover:bg-white/15 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
            >
              Explore Templates
            </a>
          </div>

          {/* Trust Line */}
          <p className="animate-fade-up-delay-3 inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
            <ShieldCheck className="w-4 h-4 text-[#268BFF] dark:text-[#38D0FF]" />
            <span>Designed for students, freshers, and ambitious professionals.</span>
          </p>
        </div>

        {/* Shaded Glassmorphic Capability Cards */}
        <div className="animate-fade-up-delay-3 mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 text-left">
          {HERO_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative rounded-2xl bg-gradient-to-br from-white/95 via-[#F7F6FF]/95 to-[#EBF5FF]/95 dark:from-[#0E1952]/95 dark:via-[#0B1442]/95 dark:to-[#09123B]/95 backdrop-blur-md border border-indigo-200/90 dark:border-white/15 p-5 shadow-[0_14px_34px_-14px_rgba(38,139,255,0.28)] dark:shadow-[0_16px_36px_-16px_rgba(0,0,0,0.65)] hover:border-[#268BFF]/60 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.badge}`} />
                <div className="flex items-start gap-3.5">
                  <span
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.badge} text-white flex items-center justify-center shrink-0 shadow-sm`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-sm sm:text-[15px] font-bold text-[#060B28] dark:text-white">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
