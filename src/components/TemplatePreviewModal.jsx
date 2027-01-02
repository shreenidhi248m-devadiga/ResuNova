import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, LayoutTemplate, Sparkles, X } from 'lucide-react';
import { RESUME_TEMPLATES } from '../data/templates';
import { ResumeDocument } from './ResumeDocument';

export function TemplatePreviewModal({ template, onClose, onUseTemplate }) {
  const [activeTemplate, setActiveTemplate] = useState(template);

  useEffect(() => {
    setActiveTemplate(template);
  }, [template]);

  useEffect(() => {
    if (!template) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [template, onClose]);

  if (!template || !activeTemplate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#050922]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="template-preview-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-[#09113B] rounded-3xl shadow-[0_32px_90px_-20px_rgba(5,9,34,0.75)] border border-white/20 dark:border-white/15 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Strip */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full shrink-0"
          style={{
            background: `linear-gradient(90deg, ${activeTemplate.secondaryColor}, ${activeTemplate.accentColor}, #38C8FF)`,
          }}
        />

        {/* Midnight Navy Studio Header */}
        <div className="relative overflow-hidden px-5 sm:px-7 py-5 bg-gradient-to-br from-[#080D2B] via-[#0D174A] to-[#091138] text-white border-b border-white/10 shrink-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(56,200,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(116,59,255,0.06)_1px,transparent_1px)] [background-size:28px_28px] opacity-70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 w-56 h-56 rounded-full bg-[#268BFF]/25 blur-3xl"
          />

          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <span className="hidden sm:flex w-11 h-11 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md items-center justify-center shrink-0">
                <LayoutTemplate className="w-5 h-5 text-[#38C8FF]" />
              </span>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3
                    id="template-preview-title"
                    className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white"
                  >
                    {activeTemplate.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/12 text-cyan-200 border border-white/15">
                    <Sparkles className="w-3 h-3 text-[#38C8FF]" />
                    {activeTemplate.category}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Best for: <span className="text-white/95 font-medium">{activeTemplate.audience}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close template preview"
              className="p-2 rounded-xl bg-white/10 border border-white/15 text-slate-200 hover:text-white hover:bg-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38C8FF] cursor-pointer shrink-0"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Quick Template Switcher Bar */}
          <div className="relative z-10 mt-4 pt-3.5 border-t border-white/10 flex items-center gap-2 overflow-x-auto pb-0.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 shrink-0 mr-1">
              Compare:
            </span>
            {RESUME_TEMPLATES.map((tpl) => {
              const isCurrent = tpl.id === activeTemplate.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setActiveTemplate(tpl)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                    isCurrent
                      ? 'bg-gradient-to-r from-[#743BFF] to-[#268BFF] text-white shadow-sm'
                      : 'bg-white/8 text-slate-300 border border-white/10 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: isCurrent ? '#FFFFFF' : tpl.accentColor }}
                  />
                  {tpl.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Studio Paper Preview Stage */}
        <div className="relative flex-1 overflow-y-auto bg-[radial-gradient(ellipse_at_top,_rgba(38,139,255,0.08),_transparent_60%),linear-gradient(180deg,_#EEF2FB_0%,_#E8EEF9_100%)] dark:bg-[#050922] p-5 sm:p-8 flex justify-center items-start">
          <div className="a4-sheet w-full max-w-[680px] self-start rounded-2xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(8,13,43,0.28)] ring-1 ring-slate-200/90 dark:ring-white/10 bg-white">
            <ResumeDocument templateId={activeTemplate.id} data={activeTemplate.sample} />
          </div>
        </div>

        {/* Studio Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-7 py-4 border-t border-slate-200/85 dark:border-white/10 bg-white dark:bg-[#080E30] shrink-0">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <div className="hidden sm:flex items-center gap-1" title="Template palette">
              <span
                className="w-3 h-3 rounded-full ring-1 ring-black/10"
                style={{ backgroundColor: activeTemplate.secondaryColor }}
              />
              <span
                className="w-3 h-3 rounded-full ring-1 ring-black/10"
                style={{ backgroundColor: activeTemplate.accentColor }}
              />
            </div>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#268BFF] dark:text-[#38D0FF] shrink-0" />
              <span>Customizable sections &amp; print-sharp PDF export</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              Close
            </button>
            {onUseTemplate ? (
              <button
                type="button"
                onClick={() => onUseTemplate(activeTemplate)}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_24px_-6px_rgba(38,139,255,0.5)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
              >
                Use {activeTemplate.name}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <Link
                to={`/builder?template=${activeTemplate.id}`}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_24px_-6px_rgba(38,139,255,0.5)] hover:brightness-105 active:scale-[0.98] transition-all"
              >
                Use {activeTemplate.name}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
