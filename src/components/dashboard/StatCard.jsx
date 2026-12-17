export function StatCard({ label, value, icon: Icon, accent = 'blue', hint }) {
  const accentStyles = {
    blue: {
      bar: 'from-[#268BFF] to-[#38C8FF]',
      iconBg: 'bg-gradient-to-br from-[#268BFF]/15 to-[#38C8FF]/20 text-[#268BFF] dark:text-[#38D0FF] ring-1 ring-[#268BFF]/20',
    },
    violet: {
      bar: 'from-[#743BFF] to-[#A855F7]',
      iconBg: 'bg-gradient-to-br from-[#743BFF]/15 to-[#268BFF]/15 text-[#743BFF] dark:text-[#A78BFA] ring-1 ring-[#743BFF]/20',
    },
    emerald: {
      bar: 'from-emerald-500 to-teal-400',
      iconBg: 'bg-gradient-to-br from-emerald-500/15 to-teal-400/15 text-emerald-600 dark:text-emerald-300 ring-1 ring-emerald-500/20',
    },
    slate: {
      bar: 'from-slate-500 to-slate-400',
      iconBg: 'bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 ring-1 ring-slate-200/80 dark:ring-white/15',
    },
  };

  const style = accentStyles[accent] || accentStyles.blue;
  const isNumeric = typeof value === 'number' || /^\d+$/.test(String(value));

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 p-5 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.1)] hover:border-[#268BFF]/40 hover:shadow-[0_14px_30px_-16px_rgba(38,139,255,0.22)] transition-all duration-200">
      {/* Subtle Top Accent Bar */}
      <div
        aria-hidden="true"
        className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r ${style.bar} opacity-75 group-hover:opacity-100 transition-opacity`}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
            {label}
          </p>
          <p
            className={`font-display font-extrabold tracking-tight text-[#080D2B] dark:text-white mt-2 truncate tabular-nums ${
              isNumeric ? 'text-2xl sm:text-[28px] leading-none' : 'text-lg sm:text-xl leading-snug'
            }`}
          >
            {value}
          </p>
          {hint && (
            <p className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-1.5 truncate">
              {hint}
            </p>
          )}
        </div>
        <span
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${style.iconBg}`}
        >
          <Icon className="w-[18px] h-[18px]" />
        </span>
      </div>
    </div>
  );
}
