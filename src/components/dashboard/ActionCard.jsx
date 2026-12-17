import { ArrowRight } from 'lucide-react';

export function ActionCard({ title, description, icon: Icon, badge, onClick, accent = 'blue' }) {
  const iconColors = {
    blue: 'from-[#268BFF]/15 to-[#38C8FF]/15 text-[#268BFF] dark:text-[#38D0FF]',
    violet: 'from-[#743BFF]/15 to-[#268BFF]/15 text-[#743BFF] dark:text-[#A78BFA]',
    emerald: 'from-emerald-500/15 to-teal-500/15 text-emerald-600 dark:text-emerald-300',
    indigo: 'from-indigo-500/15 to-[#743BFF]/15 text-indigo-600 dark:text-indigo-300',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="group text-left rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-5 shadow-[0_4px_18px_-10px_rgba(8,13,43,0.08)] hover:-translate-y-0.5 hover:border-[#268BFF]/50 hover:shadow-[0_14px_30px_-14px_rgba(38,139,255,0.28)] transition-all duration-200 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <span
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${
              iconColors[accent] || iconColors.blue
            } flex items-center justify-center shrink-0`}
          >
            <Icon className="w-5 h-5" />
          </span>
          {badge && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">
              {badge}
            </span>
          )}
        </div>

        <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#080D2B] dark:text-white mt-4 group-hover:text-[#268BFF] dark:group-hover:text-[#38D0FF] transition-colors">
          {title}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-300 mt-1.5 leading-relaxed">
          {description}
        </p>
      </div>

      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#268BFF] dark:text-[#38D0FF] mt-4">
        Open
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}
