import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Eye } from 'lucide-react';
import { ResumeDocument } from '../ResumeDocument';

const STAGE_THEMES = {
  'modern-professional':
    'from-[#E5EEFF] via-[#EDF3FF] to-[#E6F6FF] dark:from-[#0E194D] dark:via-[#101D59] dark:to-[#0B1B4A]',
  'minimal-classic':
    'from-[#ECEFF6] via-[#F2F4F9] to-[#E8EDF5] dark:from-[#111936] dark:via-[#141F45] dark:to-[#0E1533]',
  'creative-edge':
    'from-[#EFE9FF] via-[#F4EEFF] to-[#EAEFFF] dark:from-[#1B124A] dark:via-[#181552] dark:to-[#0F1947]',
  'fresh-graduate':
    'from-[#E6F3FF] via-[#ECF6FF] to-[#EEF0FF] dark:from-[#0C1D4A] dark:via-[#0F2054] dark:to-[#13184A]',
  'executive-slate':
    'from-[#FEF3C7]/75 via-[#F8FAFC] to-[#E2E8F0] dark:from-[#1E293B] dark:via-[#172033] dark:to-[#0F172A]',
  'tech-blueprint':
    'from-[#E0F2FE] via-[#EEF2FF] to-[#E0E7FF] dark:from-[#0C214A] dark:via-[#161B52] dark:to-[#0F172A]',
  'emerald-impact':
    'from-[#D1FAE5]/75 via-[#ECFDF5] to-[#E0F2FE] dark:from-[#06392F] dark:via-[#0A2E38] dark:to-[#0B1442]',
  'nordic-grid':
    'from-[#DBEAFE] via-[#EFF6FF] to-[#F1F5F9] dark:from-[#0F2147] dark:via-[#132957] dark:to-[#0B1442]',
  'academic-scholar':
    'from-[#E0E7FF] via-[#EEF2FF] to-[#F5F3FF] dark:from-[#191654] dark:via-[#1C1B4D] dark:to-[#0B1442]',
  'consultant-brief':
    'from-[#DBEAFE]/80 via-[#F1F5F9] to-[#E2E8F0] dark:from-[#0F1E42] dark:via-[#15223B] dark:to-[#0B1442]',
  'product-studio':
    'from-[#EDE9FE] via-[#E0F2FE] to-[#EFF6FF] dark:from-[#1D134F] dark:via-[#0F2257] dark:to-[#0B1442]',
  'midnight-mono':
    'from-[#E2E8F0] via-[#E0F2FE] to-[#EEF2FF] dark:from-[#091138] dark:via-[#0D1A4D] dark:to-[#060B28]',
};

export function TemplateCard({
  template,
  onPreview,
  onUse,
  useLabel = 'Use Template',
  compact = false,
}) {
  const [expanded, setExpanded] = useState(false);
  const stageGradient =
    STAGE_THEMES[template.id] ||
    'from-[#E9EFFF] to-[#F3EEFF] dark:from-[#0F1B57] dark:to-[#151B4D]';

  return (
    <article className="group relative rounded-2xl bg-white dark:bg-[#0B1442] border-[1.5px] border-indigo-200/95 dark:border-white/20 ring-1 ring-indigo-100/70 dark:ring-white/5 shadow-[0_10px_28px_-14px_rgba(8,13,43,0.14)] hover:-translate-y-1 hover:border-[#268BFF] dark:hover:border-[#38C8FF]/80 hover:ring-[#268BFF]/20 hover:shadow-[0_22px_44px_-16px_rgba(38,139,255,0.28)] transition-all duration-200 flex flex-col overflow-hidden">
      {/* Subtle Top Color Bar */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full"
        style={{
          background: `linear-gradient(90deg, ${template.secondaryColor}, ${template.accentColor})`,
        }}
      />

      {/* Portrait Resume Stage (Zero overlapping badges on the resume header) */}
      <div
        onClick={() => onPreview(template)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onPreview(template);
          }
        }}
        aria-label={`Preview ${template.name} template`}
        className={`relative bg-gradient-to-br ${stageGradient} ${
          compact ? 'p-3.5' : 'p-4 sm:p-5'
        } border-b border-indigo-100/90 dark:border-white/15 cursor-pointer overflow-hidden`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(8,13,43,0.08)_0.75px,transparent_0.75px)] dark:bg-[radial-gradient(rgba(255,255,255,0.12)_0.75px,transparent_0.75px)] [background-size:14px_14px] opacity-40"
        />

        <div className="relative mx-auto aspect-[210/297] max-w-[235px] rounded-xl overflow-hidden bg-white shadow-[0_14px_30px_-10px_rgba(8,13,43,0.22)] border border-slate-300/80 dark:border-white/15 group-hover:scale-[1.02] transition-transform duration-300">
          <ResumeDocument templateId={template.id} data={template.sample} thumbnail />

          {/* Hover Quick-Preview Pill at Bottom */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-[#080D2B]/45 via-[#080D2B]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex justify-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#080D2B] text-[11px] font-semibold shadow-md">
              <Eye className="w-3 h-3 text-[#268BFF]" />
              Quick Preview
            </span>
          </div>
        </div>
      </div>

      {/* Card Metadata & Actions */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-[#F4F6FF] dark:bg-white/10 text-[#743BFF] dark:text-[#38D0FF] border border-[#743BFF]/15 dark:border-white/10">
              {template.category}
            </span>
            <div className="flex items-center gap-1" title="Template palette">
              <span
                className="w-2.5 h-2.5 rounded-full ring-1 ring-black/10"
                style={{ backgroundColor: template.secondaryColor }}
              />
              <span
                className="w-2.5 h-2.5 rounded-full ring-1 ring-black/10"
                style={{ backgroundColor: template.accentColor }}
              />
            </div>
          </div>

          <div>
            <h3 className="font-display text-[15px] font-bold text-[#080D2B] dark:text-white group-hover:text-[#268BFF] dark:group-hover:text-[#38D0FF] transition-colors">
              {template.name}
            </h3>
            <p
              className={`text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5 ${
                expanded ? '' : 'truncate'
              }`}
            >
              Best for: {template.audience}
            </p>
          </div>

          <div className="space-y-1.5">
            <p
              className={`text-xs text-slate-600 dark:text-slate-300 leading-relaxed ${
                expanded ? '' : 'line-clamp-2'
              }`}
            >
              {template.description}
            </p>

            {expanded && (
              <div className="pt-1.5 space-y-1.5 border-t border-slate-100 dark:border-white/10">
                {template.sample?.role && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-300">
                    <span className="font-semibold text-[#080D2B] dark:text-white">
                      Sample Focus:
                    </span>{' '}
                    {template.sample.role}
                  </p>
                )}
                {Array.isArray(template.sample?.skills) && template.sample.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {template.sample.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-[10.5px] font-medium text-slate-700 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#268BFF] dark:text-[#38D0FF] hover:underline cursor-pointer"
            >
              <span>{expanded ? 'Show less' : 'View more'}</span>
              {expanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-white/10">
          <button
            type="button"
            onClick={() => onUse(template)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_8px_20px_-6px_rgba(38,139,255,0.45)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
          >
            {useLabel}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onPreview(template)}
            aria-label={`Preview ${template.name}`}
            className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-white/10 border border-slate-200/90 dark:border-white/15 hover:bg-slate-200/80 dark:hover:bg-white/15 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Preview</span>
          </button>
        </div>
      </div>
    </article>
  );
}
