import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  Eye,
  FileCheck2,
  LayoutTemplate,
  Sparkles,
} from 'lucide-react';
import { RESUME_TEMPLATES } from '../data/templates';
import { ResumeDocument } from './ResumeDocument';

export function HeroSection() {
  const heroTemplate = RESUME_TEMPLATES[0];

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
      className="relative overflow-hidden bg-gradient-to-b from-[#F6F4FF]/70 via-white to-white pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32"
    >
      {/* Subtle Background Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[900px] h-[460px] bg-gradient-to-r from-[#268BFF]/12 via-[#743BFF]/10 to-transparent blur-3xl rounded-full"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
            <div className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6F4FF] border border-[#743BFF]/20 text-xs sm:text-sm font-medium text-[#080D2B] shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#743BFF]" />
              <span>ResuNova Career Studio</span>
            </div>

            <h1 className="animate-fade-up-delay-1 font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#080D2B] leading-[1.09]">
              Your Next Opportunity Starts With a{' '}
              <span className="bg-gradient-to-r from-[#268BFF] to-[#743BFF] bg-clip-text text-transparent">
                Better Resume.
              </span>
            </h1>

            <p className="animate-fade-up-delay-2 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Create a professional, standout resume in minutes with beautiful
              templates, smart writing assistance, and effortless PDF downloads.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
              <Link
                to="/builder"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6.5 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#268BFF] to-[#743BFF] shadow-[0_12px_28px_-6px_rgba(38,139,255,0.45)] hover:shadow-[0_16px_34px_-6px_rgba(116,59,255,0.5)] hover:brightness-105 active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#268BFF]"
              >
                Build My Resume
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#templates"
                onClick={handleExploreTemplates}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6.5 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-[#080D2B] bg-white border border-slate-200 shadow-xs hover:border-[#268BFF]/45 hover:bg-slate-50/80 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
              >
                Explore Templates
              </a>
            </div>

            {/* Trust Line */}
            <p className="animate-fade-up-delay-3 text-xs sm:text-sm font-medium text-slate-500 pt-1">
              Designed for students, freshers, and ambitious professionals.
            </p>
          </div>

          {/* Right Resume Mockup Column */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            {/* Blue & Violet Gradient Glow Behind Mockup */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -m-6 bg-gradient-to-tr from-[#268BFF]/25 via-[#743BFF]/20 to-[#268BFF]/10 rounded-[36px] blur-3xl opacity-80 pointer-events-none"
            />

            <div className="relative w-full max-w-[490px]">
              {/* Main Mockup Window */}
              <div className="relative rounded-2xl bg-white border border-slate-200/90 shadow-[0_28px_70px_-18px_rgba(8,13,43,0.22)] overflow-hidden">
                {/* Browser / Studio Top Chrome */}
                <div className="h-9 bg-slate-50/95 border-b border-slate-200/80 px-4 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">
                    Modern Professional.pdf
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#268BFF]">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    Clean Layout
                  </span>
                </div>

                {/* Realistic Resume Preview */}
                <div className="aspect-[1/1.22] w-full bg-white overflow-hidden">
                  <ResumeDocument
                    templateId={heroTemplate.id}
                    data={heroTemplate.sample}
                    compact
                  />
                </div>
              </div>

              {/* Floating Mini-Card 1: Professional Template */}
              <div className="animate-float-slow hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_12px_28px_-8px_rgba(8,13,43,0.16)] absolute -left-8 top-12 z-20">
                <span className="w-8 h-8 rounded-lg bg-[#268BFF]/10 text-[#268BFF] flex items-center justify-center shrink-0">
                  <LayoutTemplate className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#080D2B]">
                    Professional Template
                  </p>
                  <p className="text-[11px] text-slate-500">Structured &amp; clean</p>
                </div>
              </div>

              {/* Floating Mini-Card 2: Live Preview */}
              <div className="animate-float-slower hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_12px_28px_-8px_rgba(8,13,43,0.16)] absolute -right-6 top-1/3 z-20">
                <span className="w-8 h-8 rounded-lg bg-[#743BFF]/10 text-[#743BFF] flex items-center justify-center shrink-0">
                  <Eye className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#080D2B]">Live Preview</p>
                  <p className="text-[11px] text-slate-500">Instant formatting</p>
                </div>
              </div>

              {/* Floating Mini-Card 3: Ready to Download */}
              <div className="animate-float-slow flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#080D2B] text-white shadow-[0_16px_32px_-8px_rgba(8,13,43,0.35)] border border-white/10 absolute right-3 sm:-right-4 -bottom-5 z-20">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#268BFF] to-[#743BFF] flex items-center justify-center shrink-0">
                  <Download className="w-4 h-4 text-white" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Ready to Download
                  </p>
                  <p className="text-[11px] text-slate-300">Instant PDF export</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
