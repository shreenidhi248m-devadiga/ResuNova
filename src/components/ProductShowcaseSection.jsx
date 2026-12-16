import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Check } from 'lucide-react';
import { RESUME_TEMPLATES } from '../data/templates';
import { ResumeDocument } from './ResumeDocument';

const ENHANCED_SUMMARIES = [
  'Computer science graduate focused on building reliable web applications, clean UI systems, and well-tested APIs.',
  'Detail-driven product developer passionate about accessible user interfaces, responsive engineering, and clear documentation.',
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
      className="relative overflow-hidden py-20 sm:py-28 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(124,59,255,0.16),_transparent_55%),radial-gradient(ellipse_at_top_right,_rgba(56,200,255,0.18),_transparent_55%),linear-gradient(180deg,_#E9F0FF_0%,_#F2ECFF_56%,_#E6F4FF_100%)] dark:bg-[radial-gradient(ellipse_at_bottom_left,_rgba(124,59,255,0.22),_transparent_55%),radial-gradient(ellipse_at_top_right,_rgba(56,200,255,0.18),_transparent_55%),linear-gradient(180deg,_#070E33_0%,_#0A1242_55%,_#060B28_100%)] border-t border-indigo-200/70 dark:border-white/10 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Persuasive Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/90 dark:bg-white/10 border border-indigo-200/80 dark:border-white/15 text-xs font-semibold uppercase tracking-widest text-[#7C3BFF] dark:text-[#38D0FF]">
              Career Studio Preview
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#060B28] dark:text-white leading-tight">
              Turn Raw Experience Into a Clear, Recruiter-Ready Resume
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              ResuNova pairs guided form sections with live typography formatting. Enter your academic projects, internships, skills, and achievements once—and switch templates anytime without reformatting a single line.
            </p>

            <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-[#268BFF]/12 text-[#268BFF] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>Live side-by-side editing with instant layout updates</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-[#743BFF]/12 text-[#743BFF] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>Smart suggestions to sharpen summaries and project bullets</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-[#268BFF]/12 text-[#268BFF] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>Built for students, fresh graduates, and career switchers</span>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                to={`/builder?template=${previewTemplateId}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_25px_-6px_rgba(38,139,255,0.45)] hover:brightness-105 active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#268BFF]"
              >
                Create Your Resume
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Interactive Studio Mockup */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-indigo-200/80 dark:border-white/15 shadow-[0_24px_60px_-18px_rgba(38,139,255,0.2)] dark:shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65)] overflow-hidden">
              {/* Studio Top Bar */}
              <div className="px-4 sm:px-5 py-3 bg-[#060B28] text-white flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38C8FF]" />
                  <span className="text-xs font-semibold tracking-wide">
                    Interactive Resume Studio
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {RESUME_TEMPLATES.slice(0, 3).map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setPreviewTemplateId(tpl.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${previewTemplateId === tpl.id
                        ? 'bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] text-white'
                        : 'bg-white/10 text-slate-300 hover:bg-white/20'
                        }`}
                    >
                      {tpl.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Split Editor & Live Preview */}
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Editable Form Representation */}
                <div className="md:col-span-5 p-4 sm:p-5 bg-slate-50/80 dark:bg-[#081038] border-b md:border-b-0 md:border-r border-slate-200 dark:border-white/10 space-y-4">
                  <div>
                    <label
                      htmlFor="showcase-name"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1"
                    >
                      Full Name
                    </label>
                    <input
                      id="showcase-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="showcase-role"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1"
                    >
                      Target Role
                    </label>
                    <input
                      id="showcase-role"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/20"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label
                        htmlFor="showcase-summary"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300"
                      >
                        Summary
                      </label>
                      <button
                        type="button"
                        onClick={handleRefineSummary}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7C3BFF] dark:text-[#38D0FF] hover:text-[#268BFF] transition-colors"
                      >
                        <Sparkles className="w-3 h-3" />
                        Refine Tone
                      </button>
                    </div>
                    <textarea
                      id="showcase-summary"
                      rows={4}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-xs text-[#060B28] dark:text-white leading-relaxed focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/20 resize-none"
                    />
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Try editing the fields above to see the live document update in real time.
                  </p>
                </div>

                {/* Live Document Preview */}
                <div className="md:col-span-7 p-4 bg-slate-100/75 dark:bg-[#050922] flex items-center justify-center">
                  <div className="w-full rounded-lg overflow-hidden shadow-md border border-slate-200 bg-white">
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
