export function SectionHeroBanner({
  badge,
  icon: Icon,
  title,
  highlight,
  description,
  rightContent,
}) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#080D2B] via-[#0D174A] to-[#091138] text-white border border-white/10 shadow-[0_20px_50px_-24px_rgba(8,13,43,0.45)] p-6 sm:p-7">
      {/* Precision Architectural Grid & Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(56,200,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(116,59,255,0.06)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_85%_85%_at_75%_40%,#000_45%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-16 w-64 h-64 rounded-full bg-[#743BFF]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-8 w-72 h-72 rounded-full bg-[#268BFF]/25 blur-3xl"
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2.5 max-w-2xl">
          {badge && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] font-semibold tracking-wide text-cyan-200">
              {Icon ? (
                <Icon className="w-3.5 h-3.5 text-[#38C8FF]" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#743BFF] to-[#38C8FF]" />
              )}
              {badge}
            </div>
          )}

          <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-tight">
            {title}
            {highlight && (
              <>
                {' '}
                <span className="bg-gradient-to-r from-[#93C5FD] via-[#38C8FF] to-[#A78BFA] bg-clip-text text-transparent">
                  {highlight}
                </span>
              </>
            )}
          </h2>

          {description && (
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {rightContent && <div className="shrink-0">{rightContent}</div>}
      </div>
    </section>
  );
}
