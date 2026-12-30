import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Check,
  ChevronDown,
  Eraser,
  Highlighter,
  Italic,
  Minus,
  Plus,
  Strikethrough,
  Underline,
} from 'lucide-react';
import { CUSTOM_FONT_GROUPS, CUSTOM_FONT_OPTIONS } from '../data/fonts';
import {
  DEFAULT_WORD_FORMAT,
  WORD_CASE_MODES,
  WORD_COLOR_SWATCHES,
  WORD_HIGHLIGHT_SWATCHES,
  WORD_PT_PRESETS,
  WORD_SIZE_MAX,
  WORD_SIZE_MIN,
  WORD_SIZE_STEP,
  clampWordEm,
  emToDisplayPt,
} from '../utils/richText';

function WordToolbarMenus({
  activeMenu,
  setActiveMenu,
  fmt,
  onApply,
  alignRight = false,
}) {
  if (!activeMenu) return null;

  const posClass = alignRight ? 'right-0' : 'left-0';

  if (activeMenu === 'font') {
    return (
      <div
        className={`absolute ${posClass} top-full mt-1.5 z-[110] w-64 p-1.5 rounded-xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 shadow-2xl max-h-64 overflow-y-auto clean-scrollbar space-y-2`}
      >
        <button
          type="button"
          onClick={() => {
            onApply({ fontId: '' });
            setActiveMenu(null);
          }}
          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
            !fmt.fontId
              ? 'bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF]'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10'
          }`}
        >
          <span>Template Default Font</span>
          {!fmt.fontId && <Check className="w-3 h-3" />}
        </button>

        {CUSTOM_FONT_GROUPS.map((group) => (
          <div key={group.category} className="space-y-0.5">
            <p className="px-2 text-[9.5px] font-bold uppercase tracking-wider text-slate-400">
              {group.category}
            </p>
            {group.options.map((opt) => {
              const active = fmt.fontId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onApply({ fontId: opt.id });
                    setActiveMenu(null);
                  }}
                  style={{
                    fontFamily: opt.cssFamily,
                    fontWeight: opt.fontWeight || 'normal',
                    fontStyle: opt.fontStyle || 'normal',
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1 rounded-lg text-xs text-left cursor-pointer ${
                    active
                      ? 'bg-[#268BFF] text-white'
                      : 'text-[#080D2B] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/10'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {active && <Check className="w-3 h-3 shrink-0" />}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    );
  }

  if (activeMenu === 'size') {
    return (
      <div
        className={`absolute ${posClass} top-full mt-1.5 z-[110] w-52 p-2 rounded-xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 shadow-2xl grid grid-cols-4 gap-1`}
      >
        {WORD_PT_PRESETS.map((preset) => {
          const active = Math.abs(fmt.sizeEm - preset.em) < 0.04;
          return (
            <button
              key={preset.pt}
              type="button"
              onClick={() => {
                onApply({ sizeEm: preset.em });
                setActiveMenu(null);
              }}
              className={`py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${
                active
                  ? 'bg-[#268BFF] text-white shadow-2xs'
                  : 'bg-slate-50 dark:bg-[#081038] text-[#080D2B] dark:text-white border border-slate-200/80 dark:border-white/15 hover:border-[#268BFF]'
              }`}
            >
              {preset.pt}
            </button>
          );
        })}
      </div>
    );
  }

  if (activeMenu === 'case') {
    return (
      <div
        className={`absolute ${posClass} top-full mt-1.5 z-[110] w-44 p-1.5 rounded-xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 shadow-2xl space-y-0.5`}
      >
        {WORD_CASE_MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onApply({ caseMode: item.id });
              setActiveMenu(null);
            }}
            className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#080D2B] dark:text-white hover:bg-[#268BFF]/10 hover:text-[#268BFF] cursor-pointer transition-colors"
          >
            {item.label}
          </button>
        ))}
      </div>
    );
  }

  if (activeMenu === 'highlight') {
    return (
      <div
        className={`absolute ${posClass} top-full mt-1.5 z-[110] w-48 p-2.5 rounded-xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 shadow-2xl space-y-2`}
      >
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Text Highlight Color
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {WORD_HIGHLIGHT_SWATCHES.map((item) => {
            const active = fmt.bgColor === item.hex;
            return (
              <button
                key={item.hex}
                type="button"
                title={item.name}
                onClick={() => {
                  onApply({ bgColor: item.hex });
                  setActiveMenu(null);
                }}
                style={{ backgroundColor: item.hex }}
                className={`h-6 rounded-md border cursor-pointer flex items-center justify-center ${
                  active
                    ? 'border-[#268BFF] ring-2 ring-[#268BFF] scale-105'
                    : 'border-slate-300/70 hover:scale-105'
                }`}
              >
                {active && <Check className="w-3 h-3 text-[#080D2B]" />}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => {
            onApply({ bgColor: '' });
            setActiveMenu(null);
          }}
          className="w-full py-1 rounded-lg border border-slate-200 dark:border-white/15 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 cursor-pointer"
        >
          No Color
        </button>
      </div>
    );
  }

  if (activeMenu === 'color') {
    return (
      <div
        className={`absolute ${posClass} top-full mt-1.5 z-[110] w-56 p-2.5 rounded-xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 shadow-2xl space-y-2`}
      >
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Font Color
        </p>
        <div className="grid grid-cols-5 gap-1.5">
          {WORD_COLOR_SWATCHES.map((hex) => {
            const active = fmt.color === hex;
            return (
              <button
                key={hex}
                type="button"
                title={hex}
                onClick={() => {
                  onApply({ color: hex });
                  setActiveMenu(null);
                }}
                style={{ backgroundColor: hex }}
                className={`h-6 rounded-md border cursor-pointer transition-transform ${
                  active
                    ? 'border-white ring-2 ring-[#268BFF] scale-110'
                    : 'border-slate-300/80 dark:border-white/25 hover:scale-105'
                }`}
              />
            );
          })}
        </div>
        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-100 dark:border-white/10">
          <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
            <input
              type="color"
              value={fmt.color || '#268BFF'}
              onChange={(e) => onApply({ color: e.target.value })}
              className="w-5 h-5 rounded border-0 bg-transparent cursor-pointer p-0"
            />
            <span>More Colors</span>
          </label>
          {fmt.color && (
            <button
              type="button"
              onClick={() => {
                onApply({ color: '' });
                setActiveMenu(null);
              }}
              className="text-[11px] font-semibold text-slate-500 hover:text-rose-500 cursor-pointer"
            >
              Automatic
            </button>
          )}
        </div>
      </div>
    );
  }

  return null;
}

/**
 * Full Microsoft Word-style Home Ribbon Bar placed across the top of the workspace.
 */
export function WordRibbonToolbar({
  hasSelection = false,
  selectedPreview = '',
  format = DEFAULT_WORD_FORMAT,
  onApplyFormat,
  documentAlign = 'left',
  onChangeDocumentAlign,
}) {
  const [activeMenu, setActiveMenu] = useState(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (!activeMenu) return undefined;
    const handleOutside = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [activeMenu]);

  const fmt = format || DEFAULT_WORD_FORMAT;
  const activePt = emToDisplayPt(fmt.sizeEm);
  const activeFontOpt = CUSTOM_FONT_OPTIONS.find((f) => f.id === fmt.fontId);
  const fontLabel = activeFontOpt ? activeFontOpt.label.split(' (')[0] : 'Default Font';
  const disabledAttr = !hasSelection;

  return (
    <div
      ref={barRef}
      onMouseDown={(e) => {
        if (e.target.tagName !== 'INPUT') {
          e.preventDefault();
        }
      }}
      role="toolbar"
      aria-label="Microsoft Word formatting ribbon"
      className="no-print sticky top-16 z-30 bg-white/95 dark:bg-[#091138]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-white/12 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.18)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Font Family + Font Size + Grow/Shrink + Case + Clear */}
          <div className="relative flex items-center gap-1 bg-slate-50/90 dark:bg-[#0D174A] border border-slate-200/90 dark:border-white/12 rounded-xl px-1.5 py-1">
            <div className="relative">
              <button
                type="button"
                disabled={disabledAttr}
                onClick={() => setActiveMenu((m) => (m === 'font' ? null : 'font'))}
                title={hasSelection ? 'Font' : 'Select words first'}
                className="w-32 sm:w-40 flex items-center justify-between gap-1 px-2 py-1 rounded-lg bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-[11.5px] font-semibold text-[#080D2B] dark:text-white disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <span
                  className="truncate"
                  style={activeFontOpt ? { fontFamily: activeFontOpt.cssFamily } : undefined}
                >
                  {fontLabel}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" />
              </button>
              {activeMenu === 'font' && (
                <WordToolbarMenus
                  activeMenu="font"
                  setActiveMenu={setActiveMenu}
                  fmt={fmt}
                  onApply={onApplyFormat}
                />
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                disabled={disabledAttr}
                onClick={() => setActiveMenu((m) => (m === 'size' ? null : 'size'))}
                title="Font Size"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-[11.5px] font-mono font-bold text-[#080D2B] dark:text-white disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>{activePt}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
              {activeMenu === 'size' && (
                <WordToolbarMenus
                  activeMenu="size"
                  setActiveMenu={setActiveMenu}
                  fmt={fmt}
                  onApply={onApplyFormat}
                />
              )}
            </div>

            <button
              type="button"
              disabled={disabledAttr || fmt.sizeEm >= WORD_SIZE_MAX - 0.01}
              onClick={() =>
                onApplyFormat({ sizeEm: clampWordEm(fmt.sizeEm + WORD_SIZE_STEP) })
              }
              title="Increase Font Size"
              aria-label="Increase Font Size"
              className="px-1.5 py-1 rounded-lg text-[11px] font-bold text-[#080D2B] dark:text-white hover:bg-white dark:hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer inline-flex items-center gap-0.5"
            >
              <span>A</span>
              <Plus className="w-2.5 h-2.5" />
            </button>

            <button
              type="button"
              disabled={disabledAttr || fmt.sizeEm <= WORD_SIZE_MIN + 0.01}
              onClick={() =>
                onApplyFormat({ sizeEm: clampWordEm(fmt.sizeEm - WORD_SIZE_STEP) })
              }
              title="Decrease Font Size"
              aria-label="Decrease Font Size"
              className="px-1.5 py-1 rounded-lg text-[11px] font-bold text-[#080D2B] dark:text-white hover:bg-white dark:hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer inline-flex items-center gap-0.5"
            >
              <span>A</span>
              <Minus className="w-2.5 h-2.5" />
            </button>

            <div className="relative">
              <button
                type="button"
                disabled={disabledAttr}
                onClick={() => setActiveMenu((m) => (m === 'case' ? null : 'case'))}
                title="Change Case"
                aria-label="Change Case"
                className="inline-flex items-center gap-0.5 px-1.5 py-1 rounded-lg text-[11px] font-bold text-[#080D2B] dark:text-white hover:bg-white dark:hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>Aa</span>
                <ChevronDown className="w-2.5 h-2.5 text-slate-400" />
              </button>
              {activeMenu === 'case' && (
                <WordToolbarMenus
                  activeMenu="case"
                  setActiveMenu={setActiveMenu}
                  fmt={fmt}
                  onApply={onApplyFormat}
                />
              )}
            </div>

            <button
              type="button"
              disabled={disabledAttr}
              onClick={() => onApplyFormat('clear')}
              title="Clear All Formatting"
              aria-label="Clear All Formatting"
              className="p-1.5 rounded-lg text-slate-500 dark:text-slate-300 hover:text-rose-600 hover:bg-white dark:hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <Eraser className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* B / I / U / S + Text Highlight + Font Color */}
          <div className="relative flex items-center gap-0.5 bg-slate-50/90 dark:bg-[#0D174A] border border-slate-200/90 dark:border-white/12 rounded-xl px-1.5 py-1">
            <button
              type="button"
              disabled={disabledAttr}
              onClick={() => onApplyFormat({ bold: !fmt.bold })}
              title="Bold"
              aria-label="Bold"
              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer ${
                fmt.bold && hasSelection
                  ? 'bg-[#268BFF] text-white shadow-2xs'
                  : 'text-[#080D2B] dark:text-slate-100 hover:bg-white dark:hover:bg-white/10'
              }`}
            >
              <Bold className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={disabledAttr}
              onClick={() => onApplyFormat({ italic: !fmt.italic })}
              title="Italic"
              aria-label="Italic"
              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer ${
                fmt.italic && hasSelection
                  ? 'bg-[#268BFF] text-white shadow-2xs'
                  : 'text-[#080D2B] dark:text-slate-100 hover:bg-white dark:hover:bg-white/10'
              }`}
            >
              <Italic className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={disabledAttr}
              onClick={() => onApplyFormat({ underline: !fmt.underline })}
              title="Underline"
              aria-label="Underline"
              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer ${
                fmt.underline && hasSelection
                  ? 'bg-[#268BFF] text-white shadow-2xs'
                  : 'text-[#080D2B] dark:text-slate-100 hover:bg-white dark:hover:bg-white/10'
              }`}
            >
              <Underline className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={disabledAttr}
              onClick={() => onApplyFormat({ strike: !fmt.strike })}
              title="Strikethrough"
              aria-label="Strikethrough"
              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer ${
                fmt.strike && hasSelection
                  ? 'bg-[#268BFF] text-white shadow-2xs'
                  : 'text-[#080D2B] dark:text-slate-100 hover:bg-white dark:hover:bg-white/10'
              }`}
            >
              <Strikethrough className="w-3.5 h-3.5" />
            </button>

            <span className="w-px h-4 bg-slate-200 dark:bg-white/15 mx-0.5" />

            <div className="relative">
              <button
                type="button"
                disabled={disabledAttr}
                onClick={() => setActiveMenu((m) => (m === 'highlight' ? null : 'highlight'))}
                title="Text Highlight Color"
                aria-label="Text Highlight Color"
                className="h-7 px-1.5 rounded-lg inline-flex items-center gap-0.5 text-[#080D2B] dark:text-white hover:bg-white dark:hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <span className="flex flex-col items-center leading-none">
                  <Highlighter className="w-3 h-3" />
                  <span
                    className="w-3.5 h-[3px] rounded-full mt-[2px]"
                    style={{ backgroundColor: fmt.bgColor || '#FEF08A' }}
                  />
                </span>
                <ChevronDown className="w-2.5 h-2.5 text-slate-400" />
              </button>
              {activeMenu === 'highlight' && (
                <WordToolbarMenus
                  activeMenu="highlight"
                  setActiveMenu={setActiveMenu}
                  fmt={fmt}
                  onApply={onApplyFormat}
                />
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                disabled={disabledAttr}
                onClick={() => setActiveMenu((m) => (m === 'color' ? null : 'color'))}
                title="Font Color"
                aria-label="Font Color"
                className="h-7 px-1.5 rounded-lg inline-flex items-center gap-0.5 text-[#080D2B] dark:text-white hover:bg-white dark:hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <span className="flex flex-col items-center leading-none">
                  <span className="text-[12px] font-extrabold">A</span>
                  <span
                    className="w-3.5 h-[3px] rounded-full mt-[1px]"
                    style={{ backgroundColor: fmt.color || '#E11D48' }}
                  />
                </span>
                <ChevronDown className="w-2.5 h-2.5 text-slate-400" />
              </button>
              {activeMenu === 'color' && (
                <WordToolbarMenus
                  activeMenu="color"
                  setActiveMenu={setActiveMenu}
                  fmt={fmt}
                  onApply={onApplyFormat}
                />
              )}
            </div>
          </div>

          {/* Paragraph Text Alignment */}
          <div className="flex items-center gap-0.5 bg-slate-50/90 dark:bg-[#0D174A] border border-slate-200/90 dark:border-white/12 rounded-xl px-1 py-1">
            {[
              { id: 'left', label: 'Align Left', icon: AlignLeft },
              { id: 'center', label: 'Align Center', icon: AlignCenter },
              { id: 'right', label: 'Align Right', icon: AlignRight },
            ].map(({ id, label, icon: AlignIcon }) => (
              <button
                key={id}
                type="button"
                onClick={() => onChangeDocumentAlign?.(id)}
                title={label}
                aria-label={label}
                className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                  documentAlign === id
                    ? 'bg-[#268BFF] text-white shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
                }`}
              >
                <AlignIcon className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>
        </div>

        {/* Live Selection Status Pill */}
        <div className="flex items-center gap-2 text-[11px]">
          {hasSelection ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#268BFF]/12 border border-[#268BFF]/30 text-[#268BFF] dark:text-[#38D0FF] font-semibold max-w-[230px]">
              <span className="w-2 h-2 rounded-full bg-[#268BFF] shrink-0" />
              <span className="truncate">
                Selected: &ldquo;{selectedPreview}&rdquo;
              </span>
            </span>
          ) : (
            <span className="text-slate-400 dark:text-slate-400 font-medium hidden xl:inline">
              Highlight any word in the editor or directly on the resume page to style it like MS Word
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Floating MS Word-style Mini Toolbar rendered cleanly above highlighted text via portal.
 */
export function WordMiniToolbar({ open, top, left, format, onApplyFormat }) {
  const [activeMenu, setActiveMenu] = useState(null);
  const miniRef = useRef(null);

  useEffect(() => {
    if (!open) {
      setActiveMenu(null);
      return undefined;
    }
    const handleOutside = (e) => {
      if (miniRef.current && !miniRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  const fmt = format || DEFAULT_WORD_FORMAT;
  const activePt = emToDisplayPt(fmt.sizeEm);
  const activeFontOpt = CUSTOM_FONT_OPTIONS.find((f) => f.id === fmt.fontId);
  const fontLabel = activeFontOpt ? activeFontOpt.label.split(' (')[0] : 'Font';

  return createPortal(
    <div
      ref={miniRef}
      role="toolbar"
      aria-label="Selection formatting toolbar"
      onMouseDown={(e) => {
        if (e.target.tagName !== 'INPUT') {
          e.preventDefault();
        }
      }}
      style={{ top, left }}
      className="fixed z-[95] w-[356px] max-w-[calc(100vw-16px)] rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 shadow-[0_22px_54px_-12px_rgba(8,13,43,0.45)] dark:shadow-[0_22px_54px_-12px_rgba(0,0,0,0.88)] p-2 space-y-1.5 select-none animate-fade-up-fast"
    >
      <div className="flex items-center gap-1.5 relative">
        <div className="relative flex-1 min-w-0">
          <button
            type="button"
            onClick={() => setActiveMenu((m) => (m === 'font' ? null : 'font'))}
            className="w-full flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-[11.5px] font-semibold text-[#080D2B] dark:text-white hover:border-[#268BFF] cursor-pointer"
          >
            <span
              className="truncate"
              style={activeFontOpt ? { fontFamily: activeFontOpt.cssFamily } : undefined}
            >
              {fontLabel}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          </button>
          {activeMenu === 'font' && (
            <WordToolbarMenus
              activeMenu="font"
              setActiveMenu={setActiveMenu}
              fmt={fmt}
              onApply={onApplyFormat}
            />
          )}
        </div>

        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setActiveMenu((m) => (m === 'size' ? null : 'size'))}
            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-[11.5px] font-mono font-bold text-[#080D2B] dark:text-white hover:border-[#268BFF] cursor-pointer"
          >
            <span>{activePt}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>
          {activeMenu === 'size' && (
            <WordToolbarMenus
              activeMenu="size"
              setActiveMenu={setActiveMenu}
              fmt={fmt}
              onApply={onApplyFormat}
              alignRight
            />
          )}
        </div>

        <button
          type="button"
          onClick={() =>
            onApplyFormat({ sizeEm: clampWordEm(fmt.sizeEm + WORD_SIZE_STEP) })
          }
          disabled={fmt.sizeEm >= WORD_SIZE_MAX - 0.01}
          title="Increase font size"
          aria-label="Increase font size"
          className="px-2 py-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-[#080D2B] dark:text-white hover:bg-[#268BFF] hover:text-white disabled:opacity-35 text-[11px] font-bold inline-flex items-center gap-0.5 cursor-pointer transition-colors shrink-0"
        >
          <span>A</span>
          <Plus className="w-2.5 h-2.5" />
        </button>

        <button
          type="button"
          onClick={() =>
            onApplyFormat({ sizeEm: clampWordEm(fmt.sizeEm - WORD_SIZE_STEP) })
          }
          disabled={fmt.sizeEm <= WORD_SIZE_MIN + 0.01}
          title="Decrease font size"
          aria-label="Decrease font size"
          className="px-2 py-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-[#080D2B] dark:text-white hover:bg-[#268BFF] hover:text-white disabled:opacity-35 text-[11px] font-bold inline-flex items-center gap-0.5 cursor-pointer transition-colors shrink-0"
        >
          <span>A</span>
          <Minus className="w-2.5 h-2.5" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-1 pt-1 border-t border-slate-100 dark:border-white/10 relative">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onApplyFormat({ bold: !fmt.bold })}
            title="Bold"
            aria-label="Bold"
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              fmt.bold
                ? 'bg-[#268BFF] text-white shadow-2xs'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
          >
            <Bold className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onApplyFormat({ italic: !fmt.italic })}
            title="Italic"
            aria-label="Italic"
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              fmt.italic
                ? 'bg-[#268BFF] text-white shadow-2xs'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
          >
            <Italic className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onApplyFormat({ underline: !fmt.underline })}
            title="Underline"
            aria-label="Underline"
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              fmt.underline
                ? 'bg-[#268BFF] text-white shadow-2xs'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
          >
            <Underline className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onApplyFormat({ strike: !fmt.strike })}
            title="Strikethrough"
            aria-label="Strikethrough"
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              fmt.strike
                ? 'bg-[#268BFF] text-white shadow-2xs'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
          >
            <Strikethrough className="w-3.5 h-3.5" />
          </button>

          <span className="w-px h-4 bg-slate-200 dark:bg-white/15 mx-0.5" />

          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu((m) => (m === 'highlight' ? null : 'highlight'))}
              title="Highlight Color"
              aria-label="Highlight Color"
              className="h-7 px-1.5 rounded-lg inline-flex items-center gap-0.5 text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
            >
              <span className="flex flex-col items-center leading-none">
                <Highlighter className="w-3 h-3" />
                <span
                  className="w-3.5 h-[3px] rounded-full mt-[2px]"
                  style={{ backgroundColor: fmt.bgColor || '#FEF08A' }}
                />
              </span>
              <ChevronDown className="w-2.5 h-2.5 text-slate-400" />
            </button>
            {activeMenu === 'highlight' && (
              <WordToolbarMenus
                activeMenu="highlight"
                setActiveMenu={setActiveMenu}
                fmt={fmt}
                onApply={onApplyFormat}
              />
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu((m) => (m === 'color' ? null : 'color'))}
              title="Font Color"
              aria-label="Font Color"
              className="h-7 px-1.5 rounded-lg inline-flex items-center gap-0.5 text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
            >
              <span className="flex flex-col items-center leading-none">
                <span className="text-[12px] font-extrabold">A</span>
                <span
                  className="w-3.5 h-[3px] rounded-full mt-[1px]"
                  style={{ backgroundColor: fmt.color || '#E11D48' }}
                />
              </span>
              <ChevronDown className="w-2.5 h-2.5 text-slate-400" />
            </button>
            {activeMenu === 'color' && (
              <WordToolbarMenus
                activeMenu="color"
                setActiveMenu={setActiveMenu}
                fmt={fmt}
                onApply={onApplyFormat}
              />
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onApplyFormat('clear')}
          title="Clear formatting"
          aria-label="Clear formatting"
          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-500 dark:text-slate-300 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors cursor-pointer"
        >
          <Eraser className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>
      </div>
    </div>,
    document.body,
  );
}
