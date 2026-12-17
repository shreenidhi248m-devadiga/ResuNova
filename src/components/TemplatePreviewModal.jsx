import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ResumeDocument } from './ResumeDocument';

export function TemplatePreviewModal({ template, onClose, onUseTemplate }) {
  useEffect(() => {
    if (!template) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [template, onClose]);

  if (!template) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#080D2B]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="template-preview-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#09113B] rounded-2xl shadow-2xl border border-slate-200 dark:border-white/15 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#060B28]">
          <div>
            <div className="flex items-center gap-2.5">
              <h3
                id="template-preview-title"
                className="font-display text-lg sm:text-xl font-bold text-[#080D2B] dark:text-white"
              >
                {template.name}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F6F4FF] dark:bg-white/10 text-[#743BFF] dark:text-[#38D0FF] border border-[#743BFF]/20 dark:border-white/15">
                {template.category}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Best for: {template.audience}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close template preview"
            className="p-2 rounded-xl text-slate-500 dark:text-slate-300 hover:text-[#080D2B] dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Readable Full Resume Document */}
        <div className="flex-1 overflow-y-auto bg-slate-100/80 dark:bg-[#050922] p-4 sm:p-8 flex justify-center">
          <div className="w-full max-w-[680px] rounded-xl overflow-hidden shadow-[0_20px_50px_-15px_rgba(8,13,43,0.2)] border border-slate-200 bg-white">
            <ResumeDocument templateId={template.id} data={template.sample} />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-6 py-4 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#060B28]">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-[#268BFF] dark:text-[#38D0FF]" />
            <span>Fully customizable sections &amp; instant PDF export</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors"
            >
              Close
            </button>
            {onUseTemplate ? (
              <button
                type="button"
                onClick={() => onUseTemplate(template)}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105 transition-all cursor-pointer"
              >
                Use Template
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <Link
                to={`/builder?template=${template.id}`}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105 transition-all"
              >
                Use Template
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
