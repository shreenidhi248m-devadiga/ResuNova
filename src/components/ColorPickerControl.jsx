import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Pipette, X } from 'lucide-react';

const ACCENT_STUDIO_SWATCHES = [
  '#268BFF', '#0EA5E9', '#38C8FF', '#0284C7',
  '#743BFF', '#6366F1', '#8B5CF6', '#EC4899',
  '#059669', '#10B981', '#0D9488', '#16A34A',
  '#E11D48', '#F97316', '#D97706', '#1E293B',
];

const BACKGROUND_STUDIO_SWATCHES = [
  '#FFFFFF', '#F8FAFC', '#F1F5F9', '#E2E8F0',
  '#FFFBEB', '#FEF3C7', '#FFF1F2', '#FDF2F8',
  '#F0F7FF', '#EFF6FF', '#E0F2FE', '#F0FDFA',
  '#F6F4FF', '#F3E8FF', '#ECFDF5', '#0B1442',
];

function normalizeHex(input, fallback = '#268BFF') {
  const raw = String(input || '').trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    const expanded = raw
      .split('')
      .map((c) => c + c)
      .join('')
      .toUpperCase();
    return `#${expanded}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) {
    return `#${raw.toUpperCase()}`;
  }
  return fallback;
}

function hexToHsv(hex) {
  const clean = normalizeHex(hex).slice(1);
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  if (delta !== 0) {
    if (max === r) {
      h = ((g - b) / delta) % 6;
    } else if (max === g) {
      h = (b - r) / delta + 2;
    } else {
      h = (r - g) / delta + 4;
    }
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  const s = max === 0 ? 0 : Math.round((delta / max) * 100);
  const v = Math.round(max * 100);

  return { h, s, v };
}

function hsvToHex(h, s, v) {
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const val = Math.max(0, Math.min(100, v)) / 100;
  const hue = ((h % 360) + 360) % 360;

  const c = val * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = val - c;

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (hue < 60) {
    r1 = c;
    g1 = x;
  } else if (hue < 120) {
    r1 = x;
    g1 = c;
  } else if (hue < 180) {
    g1 = c;
    b1 = x;
  } else if (hue < 240) {
    g1 = x;
    b1 = c;
  } else if (hue < 300) {
    r1 = x;
    b1 = c;
  } else {
    r1 = c;
    b1 = x;
  }

  const toHex = (n) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();

  return `#${toHex(r1)}${toHex(g1)}${toHex(b1)}`;
}

export function ColorPickerControl({
  value = '#268BFF',
  onChange,
  label = 'Custom',
  title = 'Custom Color',
  variant = 'accent',
}) {
  const normalized = normalizeHex(value, variant === 'background' ? '#FFFFFF' : '#268BFF');
  const [open, setOpen] = useState(false);
  const [hsv, setHsv] = useState(() => hexToHsv(normalized));
  const [hexDraft, setHexDraft] = useState(normalized);
  const [popoverPos, setPopoverPos] = useState({ top: 0, left: 0 });

  const triggerRef = useRef(null);
  const popoverRef = useRef(null);
  const svAreaRef = useRef(null);
  const hueAreaRef = useRef(null);

  useEffect(() => {
    setHexDraft(normalized);
    const currentFromHsv = hsvToHex(hsv.h, hsv.s, hsv.v);
    if (currentFromHsv !== normalized) {
      setHsv(hexToHsv(normalized));
    }
  }, [normalized]);

  const updatePopoverPosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const popW = 286;
    const popH = 345;
    const margin = 12;

    let left = rect.left;
    if (left + popW > window.innerWidth - margin) {
      left = Math.max(margin, window.innerWidth - popW - margin);
    }

    let top = rect.bottom + 8;
    if (top + popH > window.innerHeight - margin) {
      top = Math.max(margin, rect.top - popH - 8);
    }

    setPopoverPos({ top, left });
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    updatePopoverPosition();

    const handleOutside = (e) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleReposition = () => updatePopoverPosition();

    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open, updatePopoverPosition]);

  const applyHsv = (nextHsv) => {
    setHsv(nextHsv);
    const nextHex = hsvToHex(nextHsv.h, nextHsv.s, nextHsv.v);
    setHexDraft(nextHex);
    onChange(nextHex);
  };

  const handleSvPointer = (clientX, clientY) => {
    if (!svAreaRef.current) return;
    const rect = svAreaRef.current.getBoundingClientRect();
    const xRatio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const yRatio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    applyHsv({
      ...hsv,
      s: Math.round(xRatio * 100),
      v: Math.round((1 - yRatio) * 100),
    });
  };

  const handleHuePointer = (clientX) => {
    if (!hueAreaRef.current) return;
    const rect = hueAreaRef.current.getBoundingClientRect();
    const xRatio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    applyHsv({
      ...hsv,
      h: Math.round(xRatio * 360),
    });
  };

  const handleHexInputChange = (e) => {
    const raw = e.target.value;
    setHexDraft(raw);
    const cleaned = raw.trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
      const fullHex = `#${cleaned.toUpperCase()}`;
      setHsv(hexToHsv(fullHex));
      onChange(fullHex);
    }
  };

  const swatches =
    variant === 'background' ? BACKGROUND_STUDIO_SWATCHES : ACCENT_STUDIO_SWATCHES;
  const huePureColor = hsvToHex(hsv.h, 100, 100);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Choose ${title.toLowerCase()}`}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold transition-all cursor-pointer ${
          open
            ? 'bg-[#268BFF]/12 border-[#268BFF] text-[#268BFF] dark:text-[#38D0FF] ring-2 ring-[#268BFF]/20'
            : 'bg-slate-50 dark:bg-[#081038] border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:border-[#268BFF]/50'
        }`}
      >
        <span
          className="w-3.5 h-3.5 rounded-full border border-slate-300/90 dark:border-white/30 shrink-0 shadow-2xs"
          style={{ backgroundColor: normalized }}
        />
        <Pipette className="w-3 h-3 text-[#268BFF] dark:text-[#38D0FF]" />
        <span>{label}</span>
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label={title}
            style={{ top: popoverPos.top, left: popoverPos.left }}
            className="fixed z-[90] w-[286px] rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/90 dark:border-white/15 shadow-[0_24px_60px_-14px_rgba(8,13,43,0.35)] dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.8)] overflow-hidden select-none"
          >
            {/* Header */}
            <div className="px-3.5 py-2.5 bg-gradient-to-r from-[#080D2B] via-[#0F1B57] to-[#132269] text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-4 h-4 rounded-full ring-2 ring-white/40 shrink-0"
                  style={{ backgroundColor: normalized }}
                />
                <span className="font-display text-xs font-bold truncate">{title}</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close color picker"
                className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-3.5 space-y-3">
              {/* 2D Saturation / Brightness Canvas */}
              <div
                ref={svAreaRef}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  handleSvPointer(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (e.buttons === 1) {
                    handleSvPointer(e.clientX, e.clientY);
                  }
                }}
                style={{ backgroundColor: huePureColor }}
                className="relative h-36 w-full rounded-xl overflow-hidden cursor-crosshair ring-1 ring-slate-200/80 dark:ring-white/15 touch-none"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-white to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black to-transparent"
                />
                <span
                  aria-hidden="true"
                  style={{
                    left: `${hsv.s}%`,
                    top: `${100 - hsv.v}%`,
                    backgroundColor: normalized,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white shadow-[0_2px_6px_rgba(0,0,0,0.45)] pointer-events-none"
                />
              </div>

              {/* Rainbow Hue Slider */}
              <div className="space-y-1">
                <div
                  ref={hueAreaRef}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    handleHuePointer(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (e.buttons === 1) {
                      handleHuePointer(e.clientX);
                    }
                  }}
                  style={{
                    background:
                      'linear-gradient(90deg, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)',
                  }}
                  className="relative h-3.5 w-full rounded-full cursor-pointer ring-1 ring-slate-200 dark:ring-white/20 touch-none"
                >
                  <span
                    aria-hidden="true"
                    style={{
                      left: `${(hsv.h / 360) * 100}%`,
                      backgroundColor: huePureColor,
                    }}
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white shadow-[0_2px_6px_rgba(0,0,0,0.4)] pointer-events-none"
                  />
                </div>
              </div>

              {/* Quick Palette Grid */}
              <div className="grid grid-cols-8 gap-1.5">
                {swatches.map((swatch) => {
                  const active = normalized === swatch;
                  return (
                    <button
                      key={swatch}
                      type="button"
                      title={swatch}
                      onClick={() => {
                        setHsv(hexToHsv(swatch));
                        setHexDraft(swatch);
                        onChange(swatch);
                      }}
                      style={{ backgroundColor: swatch }}
                      className={`w-6 h-6 rounded-lg border transition-transform cursor-pointer flex items-center justify-center ${
                        active
                          ? 'border-[#268BFF] ring-2 ring-[#268BFF]/40 scale-110'
                          : 'border-slate-300/80 dark:border-white/20 hover:scale-105'
                      }`}
                    >
                      {active && (
                        <Check
                          className={`w-3 h-3 ${
                            swatch === '#FFFFFF' ||
                            swatch === '#F8FAFC' ||
                            swatch === '#FFFBEB' ||
                            swatch === '#F0F7FF' ||
                            swatch === '#F6F4FF' ||
                            swatch === '#ECFDF5' ||
                            swatch === '#F1F5F9' ||
                            swatch === '#FEF3C7' ||
                            swatch === '#FFF1F2' ||
                            swatch === '#FDF2F8' ||
                            swatch === '#EFF6FF' ||
                            swatch === '#E0F2FE' ||
                            swatch === '#F0FDFA' ||
                            swatch === '#F3E8FF' ||
                            swatch === '#E2E8F0'
                              ? 'text-[#080D2B]'
                              : 'text-white'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Hex Input + Done */}
              <div className="flex items-center gap-2 pt-1 border-t border-slate-100 dark:border-white/10">
                <span
                  className="w-7 h-7 rounded-lg border border-slate-200 dark:border-white/15 shrink-0"
                  style={{ backgroundColor: normalized }}
                />
                <input
                  type="text"
                  maxLength={7}
                  value={hexDraft}
                  onChange={handleHexInputChange}
                  aria-label="Hex color code"
                  placeholder="#268BFF"
                  className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs font-mono font-semibold text-[#080D2B] dark:text-white focus:outline-none focus:border-[#268BFF]"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-105 cursor-pointer shrink-0"
                >
                  Done
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
