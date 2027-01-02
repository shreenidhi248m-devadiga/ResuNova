import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, LayoutTemplate, ShieldCheck, Sparkles, Wand2 } from 'lucide-react';
import { RESUME_TEMPLATES } from '../data/templates';
import { ResumeDocument } from './ResumeDocument';

const ENHANCED_SUMMARIES = [
  'Computer science graduate focused on building reliable web applications, clean UI systems, and well-tested APIs.',
  'Detail-driven product developer passionate about accessible user interfaces, responsive engineering, and clear documentation.',
];

const STUDIO_POINTS = [
  {
    text: 'Live side-by-side editing with instant layout updates',
    icon: LayoutTemplate,
    badge: 'from-[#268BFF]/15 to-[#38C8FF]/20 text-[#268BFF] dark:text-[#38D0FF] ring-[#268BFF]/25',
  },
  {
    text: 'Smart tone refinement to sharpen summaries and project bullets',
    icon: Sparkles,
    badge: 'from-[#7C3BFF]/15 to-[#A855F7]/20 text-[#7C3BFF] dark:text-[#A78BFA] ring-[#7C3BFF]/25',
  },
  {
    text: 'Built for students, fresh graduates, and ambitious professionals',
    icon: ShieldCheck,
    badge: 'from-emerald-500/15 to-teal-400/20 text-emerald-600 dark:text-emerald-300 ring-emerald-500/25',
  },
];

export function ProductShowcaseSection() {
  const baseTemplate = RESUME_TEMPLATES[0];
  const [previewTemplateId, setPreviewTemplateId] = useState('modern-professional');
  const [fullName, setFullName] = useState(baseTemplate.sample.fullName);
  const [role, setRole] = useState(baseTemplate.sample.role);
  const [summary, setSummary] = useState(baseTemplate.sample.summary);
  const [summaryIndex, setSummaryIndex] = useState(0);

  const liveData = {
    ...baseTemplate.sample,
    fullName: fullName || 'Your Name',
    role: role || 'Target Role',
    summary: summary || baseTemplate.sample.summary,
  };

  const handleRefineSummary = () => {
    const nextIdx = (summaryIndex + 1) % ENHANCED_SUMMARIES.length;
    setSummaryIndex(nextIdx);
    setSummary(ENHANCED_SUMMARIES[nextIdx]);
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 sm:py-32 bg-[radial-gradient(ellipse_at_top_left,_rgba(124,59,255,0.18),_transparent_52%),radial-gradient(ellipse_at_bottom_right,_rgba(56,200,255,0.22),_transparent_52%),linear-gradient(180deg,_#EBF1FF_0%,_#F4EEFF_52%,_#E6F4FF_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(124,59,255,0.28),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(56,200,255,0.22),_transparent_55%),linear-gradient(180deg,_#070E33_0%,_#0A1346_55%,_#060B28_100%)] border-t border-indigo-200/70 dark:border-white/10 transition-colors duration-200"
    >
      {/* Ambient Color Orbs & Precision Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(38,139,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,59,255,0.05)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(56,200,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,59,255,0.05)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_85%_75%_at_50%_50%,#000_50%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 w-80 h-80 rounded-full bg-[#7C3BFF]/18 dark:bg-[#7C3BFF]/28 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-[#38C8FF]/20 dark:bg-[#268BFF]/24 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Persuasive Column */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/10 backdrop-blur-md border border-indigo-200/80 dark:border-white/15 text-xs font-semibold uppercase tracking-widest text-[#7C3BFF] dark:text-[#38D0FF] shadow-xs">
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#7C3BFF] to-[#38C8FF]" />
                Career Studio Preview
              </span>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#060B28] dark:text-white leading-[1.12]">
                Turn Raw Experience Into a{' '}
                <span className="bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] bg-clip-text text-transparent">
                  Recruiter-Ready Resume
                </span>
              </h2>

              <p className="text-base sm:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed">
                ResuNova pairs guided form sections with live typography formatting. Enter your academic projects, internships, skills, and achievements once—and switch templates anytime without reformatting a single line.
              </p>
            </div>

            <ul className="space-y-4 text-sm sm:text-[15px] text-slate-700 dark:text-slate-200">
              {STUDIO_POINTS.map(({ text, icon: Icon, badge }) => (
                <li
                  key={text}
                  className="flex items-center gap-3.5 p-3 rounded-2xl bg-white/75 dark:bg-white/[0.05] border border-indigo-100/90 dark:border-white/10 backdrop-blur-sm shadow-[0_6px_20px_-12px_rgba(38,139,255,0.2)]"
                >
                  <span
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br ring-1 flex items-center justify-center shrink-0 ${badge}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="font-medium leading-snug">{text}</span>
                </li>
              ))}
            </ul>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Link
                to={`/builder?template=${previewTemplateId}`}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_14px_30px_-6px_rgba(38,139,255,0.5)] hover:shadow-[0_18px_36px_-6px_rgba(56,200,255,0.6)] hover:brightness-105 active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#268BFF]"
              >
                Create Your Resume
                <ArrowRight className="w-4 h-4" />
              </Link>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <Check className="w-4 h-4 text-emerald-500" />
                Free instant PDF export
              </span>
            </div>
          </div>

          {/* Right Interactive Studio Mockup */}
          <div className="lg:col-span-7 relative">
            {/* Soft Gradient Halo Behind Studio Card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#7C3BFF]/25 via-[#268BFF]/20 to-[#38C8FF]/28 blur-xl"
            />

            <div className="relative rounded-3xl bg-white dark:bg-[#0B1442] border border-indigo-200/85 dark:border-white/15 shadow-[0_28px_70px_-18px_rgba(38,139,255,0.28)] dark:shadow-[0_28px_70px_-18px_rgba(0,0,0,0.75)] overflow-hidden">
              {/* Studio Top Bar */}
              <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-[#060B28] via-[#0D174A] to-[#081038] text-white flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#7C3BFF]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#268BFF]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#38C8FF]" />
                  </div>
                  <span className="text-xs font-semibold tracking-wide text-slate-100">
                    Interactive Resume Studio
                  </span>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {RESUME_TEMPLATES.map((tpl) => {
                    const isCurrent = previewTemplateId === tpl.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => setPreviewTemplateId(tpl.id)}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold transition-all cursor-pointer ${isCurrent
                          ? 'bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] text-white shadow-sm'
                          : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
                          }`}
                      >
                        {tpl.name.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Split Editor & Live Preview */}
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Editable Form Representation */}
                <div className="md:col-span-5 p-5 sm:p-6 bg-gradient-to-b from-[#F8FAFF] to-[#F3F5FE] dark:from-[#081038] dark:to-[#070E32] border-b md:border-b-0 md:border-r border-indigo-100/90 dark:border-white/10 space-y-5">
                  <div>
                    <label
                      htmlFor="showcase-name"
                      className="block text-[11px] font-bold uppercase tracking-wider text-[#268BFF] dark:text-[#38D0FF] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="showcase-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0E184E] border border-indigo-200/80 dark:border-white/15 text-sm text-[#060B28] dark:text-white shadow-2xs focus:outline-none focus:border-[#268BFF] focus:ring-4 focus:ring-[#268BFF]/15 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="showcase-role"
                      className="block text-[11px] font-bold uppercase tracking-wider text-[#7C3BFF] dark:text-[#A78BFA] mb-1.5"
                    >
                      Target Role
                    </label>
                    <input
                      id="showcase-role"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0E184E] border border-indigo-200/80 dark:border-white/15 text-sm text-[#060B28] dark:text-white shadow-2xs focus:outline-none focus:border-[#7C3BFF] focus:ring-4 focus:ring-[#7C3BFF]/15 transition-all"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="showcase-summary"
                        className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                      >
                        Summary
                      </label>
                      <button
                        type="button"
                        onClick={handleRefineSummary}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#7C3BFF]/12 to-[#268BFF]/15 border border-[#7C3BFF]/25 text-[11px] font-semibold text-[#7C3BFF] dark:text-[#38D0FF] hover:brightness-105 transition-all cursor-pointer"
                      >
                        <Wand2 className="w-3 h-3" />
                        Refine Tone
                      </button>
                    </div>
                    <textarea
                      id="showcase-summary"
                      rows={4}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0E184E] border border-indigo-200/80 dark:border-white/15 text-xs text-[#060B28] dark:text-white leading-relaxed shadow-2xs focus:outline-none focus:border-[#268BFF] focus:ring-4 focus:ring-[#268BFF]/15 resize-none transition-all"
                    />
                  </div>

                  <div className="pt-1 flex items-center gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <span>Edit any field to preview live updates instantly.</span>
                  </div>
                </div>

                {/* Live Document Preview Stage */}
                <div className="md:col-span-7 p-5 sm:p-6 bg-gradient-to-br from-[#E9EFFF] via-[#F2EDFF] to-[#E6F5FF] dark:from-[#060C2E] dark:via-[#070E36] dark:to-[#050922] flex flex-col justify-center">
                    <div className="a4-sheet w-full max-w-[460px] mx-auto rounded-xl overflow-hidden shadow-[0_18px_42px_-14px_rgba(8,13,43,0.22)] ring-1 ring-slate-200/90 bg-white">
                      <ResumeDocument
                        templateId={previewTemplateId}
                        data={liveData}
                        compact
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
