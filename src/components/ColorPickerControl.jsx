import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  Copy,
  Grid2x2,
  Pipette,
  Sliders,
  Sparkles,
  SwatchBook,
  X,
} from 'lucide-react';

const NEUTRAL_HD_ROW = [
  '#FFFFFF', '#F8FAFC', '#F1F5F9', '#E2E8F0',
  '#CBD5E1', '#94A3B8', '#64748B', '#475569',
  '#334155', '#1E293B', '#0F172A', '#000000',
];

const HD_SPECTRUM_HUES = [
  350, // Crimson
  12,  // Coral
  26,  // Tangerine
  44,  // Amber Gold
  78,  // Lime
  142, // Emerald
  170, // Teal
  192, // Cyan
  214, // Electric Blue
  240, // Indigo
  268, // Violet
  318, // Magenta
];

const HD_ACCENT_TIERS = [
  { s: 100, l: 91 },
  { s: 100, l: 79 },
  { s: 100, l: 64 },
  { s: 100, l: 50 },
  { s: 98, l: 41 },
  { s: 94, l: 31 },
  { s: 88, l: 20 },
];

const HD_BACKGROUND_TIERS = [
  { s: 96, l: 96 },
  { s: 96, l: 90 },
  { s: 96, l: 80 },
  { s: 100, l: 64 },
  { s: 98, l: 48 },
  { s: 92, l: 34 },
  { s: 86, l: 20 },
];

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

const DESIGNER_PALETTE_GROUPS = {
  accent: [
    {
      group: 'ResuNova Signature',
      colors: [
        { name: 'Electric Blue', hex: '#268BFF' },
        { name: 'Royal Violet', hex: '#743BFF' },
        { name: 'Cyan Glow', hex: '#06B6D4' },
        { name: 'Midnight Navy', hex: '#0F172A' },
      ],
    },
    {
      group: 'Corporate & Executive',
      colors: [
        { name: 'Cobalt', hex: '#1D4ED8' },
        { name: 'Indigo', hex: '#4338CA' },
        { name: 'Forest Emerald', hex: '#047857' },
        { name: 'Burgundy', hex: '#9F1239' },
      ],
    },
    {
      group: 'Vibrant Creative',
      colors: [
        { name: 'Crimson', hex: '#E11D48' },
        { name: 'Tangerine', hex: '#EA580C' },
        { name: 'Amber Gold', hex: '#D97706' },
        { name: 'Magenta', hex: '#C026D3' },
      ],
    },
  ],
  background: [
    {
      group: 'Crisp Paper Whites',
      colors: [
        { name: 'Pure White', hex: '#FFFFFF' },
        { name: 'Snow Tint', hex: '#F8FAFC' },
        { name: 'Cool Mist', hex: '#F1F5F9' },
        { name: 'Warm Ivory', hex: '#FFFDF7' },
      ],
    },
    {
      group: 'Soft Pastel Tints',
      colors: [
        { name: 'Ice Blue', hex: '#EFF6FF' },
        { name: 'Soft Lavender', hex: '#F5F3FF' },
        { name: 'Mint Cream', hex: '#ECFDF5' },
        { name: 'Rose Blush', hex: '#FFF1F2' },
      ],
    },
    {
      group: 'Bold Studio Surfaces',
      colors: [
        { name: 'Champagne', hex: '#FEF9C3' },
        { name: 'Slate Tint', hex: '#E2E8F0' },
        { name: 'Deep Navy', hex: '#0B1442' },
        { name: 'Obsidian', hex: '#0F172A' },
      ],
    },
  ],
};

function normalizeHex(input, fallback = '#268BFF') {
  const raw = String(input || '').trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return `#${raw
      .split('')
      .map((c) => c + c)
      .join('')
      .toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) {
    return `#${raw.toUpperCase()}`;
  }
  return fallback;
}

function hexToRgb(hex) {
  const clean = normalizeHex(hex).slice(1);
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToHex(r, g, b) {
  const clamp = (n) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();
  return `#${clamp(r)}${clamp(g)}${clamp(b)}`;
}

function hexToHsv(hex) {
  const { r: ri, g: gi, b: bi } = hexToRgb(hex);
  const r = ri / 255;
  const g = gi / 255;
  const b = bi / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  if (delta !== 0) {
    if (max === r) h = ((g - b) / delta) % 6;
    else if (max === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  const s = max === 0 ? 0 : Math.round((delta / max) * 100);
  const v = Math.round(max * 100);

  return { h, s, v };
}

function hsvToRgb(h, s, v) {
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

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

function hsvToHex(h, s, v) {
  const { r, g, b } = hsvToRgb(h, s, v);
  return rgbToHex(r, g, b);
}

function hslToHex(h, s, l) {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const lig = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * lig - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = lig - c / 2;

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

  return rgbToHex((r1 + m) * 255, (g1 + m) * 255, (b1 + m) * 255);
}

function isLightColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62;
}

function drawHdSpectrumCanvas(canvas, hue) {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 2));
  const width = Math.max(1, Math.round(rect.width * dpr));
  const height = Math.max(1, Math.round(rect.height * dpr));

  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  const image = ctx.createImageData(width, height);
  const data = image.data;
  const pure = hsvToRgb(hue, 100, 100);

  for (let y = 0; y < height; y++) {
    const val = 1 - y / Math.max(1, height - 1);
    for (let x = 0; x < width; x++) {
      const sat = x / Math.max(1, width - 1);
      const r = Math.round(((1 - sat) * 255 + sat * pure.r) * val);
      const g = Math.round(((1 - sat) * 255 + sat * pure.g) * val);
      const b = Math.round(((1 - sat) * 255 + sat * pure.b) * val);
      const idx = (y * width + x) * 4;
      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
}

function drawHdHueCanvas(canvas) {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 2));
  const width = Math.max(1, Math.round(rect.width * dpr));
  const height = Math.max(1, Math.round(rect.height * dpr));

  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  const image = ctx.createImageData(width, height);
  const data = image.data;

  for (let x = 0; x < width; x++) {
    const hue = (x / Math.max(1, width - 1)) * 360;
    const { r, g, b } = hsvToRgb(hue, 100, 100);
    for (let y = 0; y < height; y++) {
      const idx = (y * width + x) * 4;
      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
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
  const [tab, setTab] = useState('grid');
  const [hsv, setHsv] = useState(() => hexToHsv(normalized));
  const [hexDraft, setHexDraft] = useState(normalized);
  const [copied, setCopied] = useState(false);
  const [popoverPos, setPopoverPos] = useState({ top: 0, left: 0 });

  const triggerRef = useRef(null);
  const popoverRef = useRef(null);
  const svAreaRef = useRef(null);
  const hueAreaRef = useRef(null);
  const svCanvasRef = useRef(null);
  const hueCanvasRef = useRef(null);

  const supportsEyeDropper =
    typeof window !== 'undefined' && typeof window.EyeDropper === 'function';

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
    const popW = Math.min(324, window.innerWidth - 24);
    const popH = 445;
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

  useEffect(() => {
    if (!open || tab !== 'spectrum') return;
    const raf = requestAnimationFrame(() => {
      drawHdSpectrumCanvas(svCanvasRef.current, hsv.h);
      drawHdHueCanvas(hueCanvasRef.current);
    });
    return () => cancelAnimationFrame(raf);
  }, [open, tab, hsv.h]);

  const commitHex = (nextHex) => {
    const clean = normalizeHex(nextHex, normalized);
    setHsv(hexToHsv(clean));
    setHexDraft(clean);
    onChange(clean);
  };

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
      commitHex(`#${cleaned}`);
    }
  };

  const handleCopyHex = async () => {
    try {
      await navigator.clipboard.writeText(normalized);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleNativeEyeDropper = async () => {
    if (!supportsEyeDropper) return;
    try {
      const eyeDropper = new window.EyeDropper();
      const result = await eyeDropper.open();
      if (result?.sRGBHex) {
        commitHex(result.sRGBHex);
      }
    } catch {
      // User cancelled eyedropper
    }
  };

  const rgb = useMemo(() => hexToRgb(normalized), [normalized]);

  const hdGridRows = useMemo(() => {
    const tiers = variant === 'background' ? HD_BACKGROUND_TIERS : HD_ACCENT_TIERS;
    return [
      NEUTRAL_HD_ROW,
      ...tiers.map((tier) =>
        HD_SPECTRUM_HUES.map((hue) => hslToHex(hue, tier.s, tier.l)),
      ),
    ];
  }, [variant]);

  const tonalShades = useMemo(() => {
    return [
      hsvToHex(hsv.h, Math.min(100, Math.max(hsv.s, 75)), 34),
      hsvToHex(hsv.h, Math.min(100, Math.max(hsv.s, 85)), 58),
      hsvToHex(hsv.h, Math.min(100, Math.max(hsv.s, 92)), 88),
      hsvToHex(hsv.h, 52, 96),
      hsvToHex(hsv.h, 18, 99),
    ];
  }, [hsv.h, hsv.s]);

  const swatches =
    variant === 'background' ? BACKGROUND_STUDIO_SWATCHES : ACCENT_STUDIO_SWATCHES;
  const paletteGroups =
    variant === 'background'
      ? DESIGNER_PALETTE_GROUPS.background
      : DESIGNER_PALETTE_GROUPS.accent;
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
            className="fixed z-[90] w-[324px] max-w-[calc(100vw-24px)] rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/95 dark:border-white/15 shadow-[0_26px_64px_-14px_rgba(8,13,43,0.4)] dark:shadow-[0_26px_64px_-14px_rgba(0,0,0,0.85)] overflow-hidden select-none"
          >
            {/* Header */}
            <div className="px-3.5 py-2.5 bg-gradient-to-r from-[#060B28] via-[#0E1952] to-[#132269] text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-4.5 h-4.5 rounded-full ring-2 ring-white shrink-0"
                  style={{
                    backgroundColor: normalized,
                    boxShadow: `0 0 12px 1px ${normalized}`,
                  }}
                />
                <span className="font-display text-xs font-bold truncate">{title}</span>
                <span className="px-1.5 py-0.5 rounded bg-cyan-400/25 border border-cyan-300/40 text-[9.5px] font-mono font-bold text-cyan-200 shrink-0">
                  HD
                </span>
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

            {/* Studio Mode Tabs */}
            <div className="px-3 pt-2.5 pb-1.5 bg-slate-50/75 dark:bg-[#081038] border-b border-slate-100 dark:border-white/10">
              <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-200/65 dark:bg-white/5">
                {[
                  { id: 'grid', label: 'HD Grid', icon: Grid2x2 },
                  { id: 'spectrum', label: 'Spectrum', icon: Sparkles },
                  { id: 'palette', label: 'Palettes', icon: SwatchBook },
                  { id: 'sliders', label: 'RGB / HSL', icon: Sliders },
                ].map(({ id: tabId, label: tabLabel, icon: TabIcon }) => (
                  <button
                    key={tabId}
                    type="button"
                    onClick={() => setTab(tabId)}
                    className={`inline-flex items-center justify-center gap-1 py-1 px-1 rounded-lg text-[10.5px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      tab === tabId
                        ? 'bg-white dark:bg-[#13205E] text-[#268BFF] dark:text-[#38D0FF] shadow-2xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#080D2B] dark:hover:text-white'
                    }`}
                  >
                    <TabIcon className="w-3 h-3 shrink-0" />
                    {tabLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3.5 space-y-3">
              {tab === 'grid' && (
                <>
                  {/* Crystal-Sharp 12x8 HD Color Matrix */}
                  <div className="p-1.5 rounded-xl bg-slate-100/90 dark:bg-[#060B28] ring-1 ring-slate-200 dark:ring-white/15 space-y-[2px]">
                    {hdGridRows.map((row, rowIdx) => (
                      <div key={rowIdx} className="grid grid-cols-12 gap-[2px]">
                        {row.map((cellHex, cellIdx) => {
                          const active = normalized === cellHex;
                          return (
                            <button
                              key={`${rowIdx}-${cellIdx}-${cellHex}`}
                              type="button"
                              title={cellHex}
                              aria-label={`Select color ${cellHex}`}
                              onClick={() => commitHex(cellHex)}
                              style={{
                                backgroundColor: cellHex,
                                boxShadow: active ? `0 0 10px 1px ${cellHex}` : undefined,
                              }}
                              className={`h-[20px] w-full rounded-[3px] transition-transform cursor-pointer flex items-center justify-center ${
                                active
                                  ? 'ring-2 ring-white outline outline-2 outline-[#268BFF] scale-[1.15] z-20'
                                  : 'hover:scale-[1.18] hover:z-10 hover:ring-2 hover:ring-white'
                              }`}
                            >
                              {active && (
                                <Check
                                  className={`w-2.5 h-2.5 ${
                                    isLightColor(cellHex) ? 'text-[#080D2B]' : 'text-white'
                                  }`}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>

                  {/* Vivid Shades & Tints Strip */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <span>Vivid Shades &amp; Tints</span>
                      <span className="font-mono text-slate-500 dark:text-slate-300">
                        {hsv.h}° · {hsv.s}% · {hsv.v}%
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {tonalShades.map((shadeHex, idx) => (
                        <button
                          key={`${shadeHex}-${idx}`}
                          type="button"
                          title={shadeHex}
                          onClick={() => commitHex(shadeHex)}
                          style={{
                            backgroundColor: shadeHex,
                            boxShadow:
                              normalized === shadeHex
                                ? `0 0 10px 0px ${shadeHex}`
                                : undefined,
                          }}
                          className={`h-6 rounded-md border transition-transform cursor-pointer flex items-center justify-center ${
                            normalized === shadeHex
                              ? 'border-white ring-2 ring-[#268BFF] scale-105 shadow-sm'
                              : 'border-slate-300/70 dark:border-white/20 hover:scale-105 hover:ring-1 hover:ring-[#268BFF]/60'
                          }`}
                        >
                          {normalized === shadeHex && (
                            <Check
                              className={`w-2.5 h-2.5 ${
                                isLightColor(shadeHex) ? 'text-[#080D2B]' : 'text-white'
                              }`}
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {tab === 'spectrum' && (
                <>
                  {/* Retina HiDPI Pixel-Exact 2D Canvas */}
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
                    className="relative h-36 w-full rounded-xl overflow-hidden cursor-crosshair ring-1 ring-slate-300/80 dark:ring-white/20 touch-none"
                  >
                    <canvas ref={svCanvasRef} className="block w-full h-full" />
                    <span
                      aria-hidden="true"
                      style={{
                        left: `${hsv.s}%`,
                        top: `${100 - hsv.v}%`,
                        backgroundColor: normalized,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white ring-1 ring-black/45 shadow-md pointer-events-none"
                    />
                  </div>

                  {/* HiDPI Pixel-Exact Hue Canvas Bar */}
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
                    className="relative h-3.5 w-full rounded-full cursor-pointer ring-1 ring-slate-300/80 dark:ring-white/25 touch-none"
                  >
                    <canvas
                      ref={hueCanvasRef}
                      className="block w-full h-full rounded-full"
                    />
                    <span
                      aria-hidden="true"
                      style={{
                        left: `${(hsv.h / 360) * 100}%`,
                        backgroundColor: huePureColor,
                      }}
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white ring-1 ring-black/40 shadow-md pointer-events-none"
                    />
                  </div>

                  {/* Quick Swatches */}
                  <div className="grid grid-cols-8 gap-1.5">
                    {swatches.map((swatch) => {
                      const active = normalized === swatch;
                      return (
                        <button
                          key={swatch}
                          type="button"
                          title={swatch}
                          onClick={() => commitHex(swatch)}
                          style={{ backgroundColor: swatch }}
                          className={`w-full h-6 rounded-md border transition-transform cursor-pointer flex items-center justify-center ${
                            active
                              ? 'border-[#268BFF] ring-2 ring-[#268BFF]/40 scale-110'
                              : 'border-slate-300/80 dark:border-white/20 hover:scale-105'
                          }`}
                        >
                          {active && (
                            <Check
                              className={`w-3 h-3 ${
                                isLightColor(swatch) ? 'text-[#080D2B]' : 'text-white'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {tab === 'palette' && (
                <div className="space-y-3 max-h-[244px] overflow-y-auto clean-scrollbar pr-0.5">
                  {paletteGroups.map((group) => (
                    <div key={group.group} className="space-y-1.5">
                      <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                        {group.group}
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {group.colors.map((item) => {
                          const active = normalized === item.hex;
                          return (
                            <button
                              key={item.hex}
                              type="button"
                              onClick={() => commitHex(item.hex)}
                              className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                                active
                                  ? 'border-[#268BFF] bg-[#268BFF]/10 ring-1 ring-[#268BFF]/30'
                                  : 'border-slate-200/80 dark:border-white/10 bg-slate-50/60 dark:bg-[#081038] hover:border-[#268BFF]/45'
                              }`}
                            >
                              <span
                                className="w-5 h-5 rounded-md border border-slate-300/70 dark:border-white/20 shrink-0 flex items-center justify-center"
                                style={{ backgroundColor: item.hex }}
                              >
                                {active && (
                                  <Check
                                    className={`w-3 h-3 ${
                                      isLightColor(item.hex) ? 'text-[#080D2B]' : 'text-white'
                                    }`}
                                  />
                                )}
                              </span>
                              <span className="min-w-0">
                                <span className="block text-[11px] font-semibold text-[#080D2B] dark:text-white truncate">
                                  {item.name}
                                </span>
                                <span className="block text-[9.5px] font-mono text-slate-400">
                                  {item.hex}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'sliders' && (
                <div className="space-y-3">
                  {/* RGB Precision Sliders */}
                  <div className="space-y-2">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                      RGB Channels
                    </p>
                    {[
                      {
                        key: 'r',
                        label: 'Red',
                        value: rgb.r,
                        gradient: `linear-gradient(90deg, rgb(0,${rgb.g},${rgb.b}), rgb(255,${rgb.g},${rgb.b}))`,
                      },
                      {
                        key: 'g',
                        label: 'Green',
                        value: rgb.g,
                        gradient: `linear-gradient(90deg, rgb(${rgb.r},0,${rgb.b}), rgb(${rgb.r},255,${rgb.b}))`,
                      },
                      {
                        key: 'b',
                        label: 'Blue',
                        value: rgb.b,
                        gradient: `linear-gradient(90deg, rgb(${rgb.r},${rgb.g},0), rgb(${rgb.r},${rgb.g},255))`,
                      },
                    ].map((channel) => (
                      <div key={channel.key} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-slate-600 dark:text-slate-300">
                            {channel.label}
                          </span>
                          <span className="font-mono font-bold text-[#080D2B] dark:text-white tabular-nums">
                            {channel.value}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={255}
                          value={channel.value}
                          onChange={(e) => {
                            const nextVal = Number(e.target.value);
                            const nextRgb = { ...rgb, [channel.key]: nextVal };
                            commitHex(rgbToHex(nextRgb.r, nextRgb.g, nextRgb.b));
                          }}
                          style={{ background: channel.gradient }}
                          className="w-full h-2.5 rounded-full appearance-none cursor-pointer accent-white ring-1 ring-slate-300/70 dark:ring-white/20"
                        />
                      </div>
                    ))}
                  </div>

                  {/* HSV Hue, Saturation & Brightness Sliders */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-white/10">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                      Saturation &amp; Brightness
                    </p>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          Saturation
                        </span>
                        <span className="font-mono font-bold text-[#080D2B] dark:text-white tabular-nums">
                          {hsv.s}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={hsv.s}
                        onChange={(e) => applyHsv({ ...hsv, s: Number(e.target.value) })}
                        style={{
                          background: `linear-gradient(90deg, ${hsvToHex(hsv.h, 0, hsv.v)}, ${hsvToHex(hsv.h, 100, hsv.v)})`,
                        }}
                        className="w-full h-2.5 rounded-full appearance-none cursor-pointer accent-white ring-1 ring-slate-300/70 dark:ring-white/20"
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          Brightness
                        </span>
                        <span className="font-mono font-bold text-[#080D2B] dark:text-white tabular-nums">
                          {hsv.v}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={hsv.v}
                        onChange={(e) => applyHsv({ ...hsv, v: Number(e.target.value) })}
                        style={{
                          background: `linear-gradient(90deg, #000000, ${hsvToHex(hsv.h, hsv.s, 100)})`,
                        }}
                        className="w-full h-2.5 rounded-full appearance-none cursor-pointer accent-white ring-1 ring-slate-300/70 dark:ring-white/20"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Hex + Eyedropper + Copy + Done */}
              <div className="flex items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-white/10">
                <span
                  className="w-7.5 h-7.5 rounded-lg border-2 border-white ring-1 ring-slate-300/80 dark:ring-white/25 shrink-0"
                  style={{
                    backgroundColor: normalized,
                    boxShadow: `0 0 12px 0px ${normalized}80`,
                  }}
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
                  onClick={handleCopyHex}
                  title="Copy HEX code"
                  aria-label="Copy HEX code"
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-200 hover:text-[#268BFF] transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
                {supportsEyeDropper && (
                  <button
                    type="button"
                    onClick={handleNativeEyeDropper}
                    title="Pick color from screen"
                    aria-label="Pick color from screen"
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-200 hover:text-[#268BFF] transition-colors cursor-pointer shrink-0"
                  >
                    <Pipette className="w-3.5 h-3.5" />
                  </button>
                )}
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
