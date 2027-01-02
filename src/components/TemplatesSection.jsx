import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ArrowRight } from 'lucide-react';
import { RESUME_TEMPLATES } from '../data/templates';
import { ResumeDocument } from './ResumeDocument';
import { TemplatePreviewModal } from './TemplatePreviewModal';

export function TemplatesSection() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  return (
    <section
      id="templates"
      className="relative overflow-hidden py-20 sm:py-28 bg-[radial-gradient(ellipse_at_top_left,_rgba(124,59,255,0.16),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(56,200,255,0.18),_transparent_55%),linear-gradient(180deg,_#E6EDFF_0%,_#EFEBFF_52%,_#E3F2FF_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(124,59,255,0.22),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(56,200,255,0.2),_transparent_55%),linear-gradient(180deg,_#091240_0%,_#0D154B_55%,_#071038_100%)] border-y border-indigo-200/70 dark:border-white/10 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/90 dark:bg-white/10 border border-indigo-200/80 dark:border-white/15 text-xs font-semibold uppercase tracking-widest text-[#7C3BFF] dark:text-[#38D0FF] mb-3.5 shadow-2xs">
            Resume Templates
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#060B28] dark:text-white">
            A Resume That Reflects Your Potential
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Explore clean, structured layouts tailored for students, graduates, and experienced professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7">
          {RESUME_TEMPLATES.map((tpl) => (
            <article
              key={tpl.id}
              className="group flex flex-col rounded-2xl bg-white dark:bg-[#0B1442] border-[1.5px] border-indigo-200/95 dark:border-white/20 ring-1 ring-indigo-100/70 dark:ring-white/5 shadow-[0_12px_32px_-14px_rgba(38,139,255,0.18)] dark:shadow-[0_16px_38px_-16px_rgba(0,0,0,0.65)] hover:shadow-[0_24px_48px_-16px_rgba(38,139,255,0.28)] hover:border-[#268BFF] dark:hover:border-[#38C8FF]/80 hover:ring-[#268BFF]/20 transition-all duration-300 overflow-hidden"
            >
              {/* Clean Shaded Thumbnail Surface (No overlapping badges) */}
              <div className="bg-gradient-to-br from-[#E9EFFF] to-[#F3EEFF] dark:from-[#0F1B57] dark:to-[#151B4D] p-4 border-b border-indigo-100/90 dark:border-white/15">
                  <div className="aspect-[210/297] max-w-[240px] mx-auto rounded-xl overflow-hidden bg-white shadow-[0_10px_24px_-8px_rgba(6,11,40,0.15)] border border-slate-300/80 dark:border-white/15 group-hover:scale-[1.015] transition-transform duration-300">
                    <ResumeDocument
                      templateId={tpl.id}
                      data={tpl.sample}
                      thumbnail
                    />
                  </div>
                </div>

                {/* Simple, Clean Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-display text-lg font-bold text-[#060B28] dark:text-white">
                        {tpl.name}
                      </h3>
                      <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#EEF3FF] dark:bg-white/10 text-[#268BFF] dark:text-[#38D0FF]">
                        {tpl.category}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {tpl.description}
                    </p>
                  </div>

                  {/* Single-line crisp action buttons */}
                  <div className="flex items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedTemplate(tpl)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#060B28] dark:text-slate-100 bg-slate-100 dark:bg-white/10 hover:bg-slate-200/80 dark:hover:bg-white/16 whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Preview
                    </button>
                    <Link
                      to={`/builder?template=${tpl.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-xs hover:brightness-105 whitespace-nowrap transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
                    >
                      Use Template
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  </div>
                </div>
            </article>
          ))}
        </div>
      </div>

      <TemplatePreviewModal
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
      />
    </section>
  );
}
