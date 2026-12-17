export function StatCard({ label, value, icon: Icon, accent = 'blue', hint }) {
  const accentStyles = {
    blue: 'bg-[#268BFF]/10 text-[#268BFF] dark:bg-[#268BFF]/20 dark:text-[#38D0FF]',
    violet: 'bg-[#743BFF]/10 text-[#743BFF] dark:bg-[#743BFF]/20 dark:text-[#A78BFA]',
    emerald: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300',
    slate: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200',
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-4 sm:p-5 shadow-[0_4px_18px_-10px_rgba(8,13,43,0.08)] hover:border-[#268BFF]/35 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
            {label}
          </p>
          <p className="font-display text-xl sm:text-2xl font-bold text-[#080D2B] dark:text-white mt-1.5 truncate">
            {value}
          </p>
          {hint && (
            <p className="text-[11px] text-slate-400 dark:text-slate-400 mt-1 truncate">
              {hint}
            </p>
          )}
        </div>
        <span
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
            accentStyles[accent] || accentStyles.blue
          }`}
        >
          <Icon className="w-5 h-5" />
        </span>
      </div>
    </div>
  );
}
