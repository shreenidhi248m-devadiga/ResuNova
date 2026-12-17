import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

export function ProfileCompletionCard({ progress, onContinueEditing }) {
  const { percentage, completedCount, totalCount, sections, missingSections } = progress;

  return (
    <section className="h-full rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 p-5 sm:p-6 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
              Complete Your Profile
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {completedCount} of {totalCount} career sections filled
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-[#743BFF]/12 to-[#268BFF]/15 text-[#268BFF] dark:text-[#38D0FF]">
            {percentage}%
          </span>
        </div>

        {/* Real Progress Bar */}
        <div className="mt-3.5 h-2 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Section Breakdown */}
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {sections.map((section) => (
            <li
              key={section.key}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs ${
                section.completed
                  ? 'bg-emerald-50/70 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                  : 'bg-slate-50 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300'
              }`}
            >
              {section.completed ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              )}
              <span className="truncate font-medium">{section.label}</span>
            </li>
          ))}
        </ul>

        {missingSections.length > 0 ? (
          <p className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-3">
            Missing: {missingSections.map((s) => s.label).join(', ')}
          </p>
        ) : (
          <p className="text-[11.5px] text-emerald-600 dark:text-emerald-300 font-medium mt-3">
            All core career sections are complete and ready to highlight.
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={onContinueEditing}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#080D2B] dark:bg-gradient-to-r dark:from-[#743BFF] dark:to-[#268BFF] hover:bg-[#10184B] transition-colors cursor-pointer"
      >
        Continue Editing
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </section>
  );
}
