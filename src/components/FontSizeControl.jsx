import { Minus, Plus, RotateCcw } from 'lucide-react';
import {
  FONT_SCALE_MAX,
  FONT_SCALE_MIN,
  FONT_SCALE_STEP,
  FONT_SIZE_PRESETS,
  clampFontScale,
} from '../utils/resumeHelpers';

/**
 * Reusable font-size stepper and preset selector for resizing resume typography.
 * Supports `toolbar` (dark glass bar above Live Resume Preview) and `studio` (form cards/modals).
 */
export function FontSizeControl({ value = 1, onChange, variant = 'studio' }) {
  const scale = clampFontScale(value);
  const percent = Math.round(scale * 100);
  const canDecrease = scale > FONT_SCALE_MIN + 0.001;
  const canIncrease = scale < FONT_SCALE_MAX - 0.001;
  const isDefault = Math.abs(scale - 1) < 0.01;

  const stepBy = (delta) => {
    onChange(clampFontScale(scale + delta));
  };

  if (variant === 'toolbar') {
    return (
      <div
        className="inline-flex items-center gap-1 rounded-full bg-white/10 border border-white/15 px-1.5 py-0.5 text-white"
        role="group"
        aria-label="Resume font size"
      >
        <button
          type="button"
          onClick={() => stepBy(-FONT_SCALE_STEP)}
          disabled={!canDecrease}
          title="Make resume font smaller"
          aria-label="Make resume font smaller"
          className="px-1.5 py-0.5 rounded-full text-[11px] font-bold hover:bg-white/15 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer inline-flex items-center gap-0.5"
        >
          <Minus className="w-3 h-3" />
          <span>A-</span>
        </button>

        <span
          className="px-1.5 text-[10.5px] font-mono font-semibold text-cyan-200 tabular-nums min-w-[40px] text-center"
          title="Current resume font size"
        >
          {percent}%
        </span>

        <button
          type="button"
          onClick={() => stepBy(FONT_SCALE_STEP)}
          disabled={!canIncrease}
          title="Make resume font bigger"
          aria-label="Make resume font bigger"
          className="px-1.5 py-0.5 rounded-full text-[11px] font-bold hover:bg-white/15 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer inline-flex items-center gap-0.5"
        >
          <span>A+</span>
          <Plus className="w-3 h-3" />
        </button>

        {!isDefault && (
          <button
            type="button"
            onClick={() => onChange(1)}
            title="Reset font size to 100%"
            aria-label="Reset font size to 100%"
            className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-[#081038] border border-slate-200 dark:border-white/15 p-0.5">
          <button
            type="button"
            onClick={() => stepBy(-FONT_SCALE_STEP)}
            disabled={!canDecrease}
            title="Make resume font smaller"
            aria-label="Make resume font smaller"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold text-[#080D2B] dark:text-white hover:bg-white dark:hover:bg-[#13205E] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <Minus className="w-3 h-3" />
            <span>A-</span>
          </button>
          <span className="px-2 text-[11px] font-mono font-bold text-[#268BFF] dark:text-[#38D0FF] tabular-nums min-w-[44px] text-center">
            {percent}%
          </span>
          <button
            type="button"
            onClick={() => stepBy(FONT_SCALE_STEP)}
            disabled={!canIncrease}
            title="Make resume font bigger"
            aria-label="Make resume font bigger"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold text-[#080D2B] dark:text-white hover:bg-white dark:hover:bg-[#13205E] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <span>A+</span>
            <Plus className="w-3 h-3" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {FONT_SIZE_PRESETS.map((preset) => {
            const active = Math.abs(scale - preset.scale) < 0.025;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onChange(preset.scale)}
                className={`px-2 py-1 rounded-lg text-[10.5px] font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#268BFF] text-white border-transparent shadow-2xs'
                    : 'bg-white dark:bg-[#0B1442] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/15 hover:border-[#268BFF]/50'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <input
        type="range"
        min={FONT_SCALE_MIN}
        max={FONT_SCALE_MAX}
        step={FONT_SCALE_STEP}
        value={scale}
        onChange={(e) => onChange(clampFontScale(e.target.value))}
        aria-label="Resume font size slider"
        className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-white/15 accent-[#268BFF] cursor-pointer"
      />
    </div>
  );
}
