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
      className="py-20 sm:py-28 bg-gradient-to-b from-slate-50/80 via-[#F6F4FF]/45 to-slate-50/60 border-y border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#743BFF] mb-3">
            Resume Templates
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#080D2B]">
            A Resume That Reflects Your Potential
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Explore carefully structured layouts tailored for students, graduates, and experienced professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7">
          {RESUME_TEMPLATES.map((tpl) => (
            <article
              key={tpl.id}
              className="group flex flex-col rounded-2xl bg-white border border-slate-200/90 shadow-[0_6px_24px_-12px_rgba(8,13,43,0.1)] hover:shadow-[0_24px_48px_-16px_rgba(8,13,43,0.16)] hover:border-[#268BFF]/40 transition-all duration-300 overflow-hidden"
            >
              {/* Authentic Resume Thumbnail */}
              <div className="relative bg-slate-100/80 p-4 border-b border-slate-200/70">
                <div className="aspect-[1/1.25] rounded-lg overflow-hidden bg-white shadow-sm border border-slate-200/80 group-hover:scale-[1.015] transition-transform duration-300">
                  <ResumeDocument
                    templateId={tpl.id}
                    data={tpl.sample}
                    compact
                  />
                </div>
                <span className="absolute top-6 right-6 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 backdrop-blur-xs text-[#080D2B] border border-slate-200/80 shadow-xs">
                  {tpl.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#080D2B]">
                    {tpl.name}
                  </h3>
                  <p className="text-xs font-medium text-[#268BFF] mt-0.5">
                    {tpl.audience}
                  </p>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {tpl.description}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTemplate(tpl)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#080D2B] bg-slate-100 hover:bg-slate-200/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
                  >
                    <Eye className="w-4 h-4" />
                    Preview
                  </button>
                  <Link
                    to={`/builder?template=${tpl.id}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-xs hover:brightness-105 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
                  >
                    Use Template
                    <ArrowRight className="w-3.5 h-3.5" />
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
