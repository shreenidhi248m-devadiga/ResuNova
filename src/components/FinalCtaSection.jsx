import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResuNovaLogo } from './ResuNovaLogo';

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 bg-gradient-to-br from-[#050922] via-[#09123E] to-[#0E1B5C]">
      {/* Subtle Decorative Lighting matching the logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#7C3BFF]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#38C8FF]/22 blur-3xl"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="flex justify-center">
          <ResuNovaLogo variant="light" size="lg" showTagline />
        </div>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-tight">
          Your Future Deserves a Great First Impression.
        </h2>

        <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
          Take the next step toward your career with a resume that presents your skills and achievements clearly.
        </p>

        <div className="pt-2">
          <Link
            to="/signup"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_14px_32px_-8px_rgba(38,139,255,0.5)] hover:brightness-110 active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B28] focus-visible:ring-[#38C8FF]"
          >
            Get Started for Free
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
