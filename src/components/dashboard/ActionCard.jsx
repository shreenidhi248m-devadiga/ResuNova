import { ArrowRight } from 'lucide-react';

export function ActionCard({ title, description, icon: Icon, badge, onClick, accent = 'blue' }) {
  const iconColors = {
    blue: 'from-[#268BFF]/15 to-[#38C8FF]/20 text-[#268BFF] dark:text-[#38D0FF] ring-[#268BFF]/20',
    violet: 'from-[#743BFF]/15 to-[#268BFF]/20 text-[#743BFF] dark:text-[#A78BFA] ring-[#743BFF]/20',
    emerald: 'from-emerald-500/15 to-teal-500/20 text-emerald-600 dark:text-emerald-300 ring-emerald-500/20',
    indigo: 'from-indigo-500/15 to-[#743BFF]/20 text-indigo-600 dark:text-indigo-300 ring-indigo-500/20',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative text-left rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 p-5 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] hover:-translate-y-0.5 hover:border-[#268BFF]/50 hover:shadow-[0_18px_36px_-16px_rgba(38,139,255,0.26)] transition-all duration-200 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF]"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <span
            className={`w-11 h-11 rounded-xl bg-gradient-to-br ring-1 ${
              iconColors[accent] || iconColors.blue
            } flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
          >
            <Icon className="w-5 h-5" />
          </span>
          {badge && (
            <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-[#F6F4FF] dark:bg-white/10 text-[#743BFF] dark:text-[#38D0FF] border border-[#743BFF]/15 dark:border-white/10">
              {badge}
            </span>
          )}
        </div>

        <h3 className="font-display text-[15px] font-bold text-[#080D2B] dark:text-white mt-4 group-hover:text-[#268BFF] dark:group-hover:text-[#38D0FF] transition-colors">
          {title}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-300 mt-1.5 leading-relaxed">
          {description}
        </p>
      </div>

      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#268BFF] dark:text-[#38D0FF] mt-4 pt-3 border-t border-slate-100 dark:border-white/10 w-full justify-between">
        <span>Launch</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
      </span>
    </button>
  );
}
