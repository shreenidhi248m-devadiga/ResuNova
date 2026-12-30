import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Bold,
  Check,
  ChevronDown,
  Eraser,
  Italic,
  Minus,
  Plus,
  Strikethrough,
  Underline,
} from 'lucide-react';
import { CUSTOM_FONT_GROUPS, CUSTOM_FONT_OPTIONS, resolveCustomFontMeta } from '../data/fonts';
import {
  WORD_COLOR_SWATCHES,
  WORD_PT_PRESETS,
  WORD_SIZE_MAX,
  WORD_SIZE_MIN,
  WORD_SIZE_STEP,
  clampWordEm,
  emToDisplayPt,
  normalizeRichFieldToHtml,
  sanitizeFontId,
  sanitizeHexColor,
  sanitizeInlineRichHtml,
} from '../utils/richText';

function unwrapAllFormatting(fragment) {
  const tags = Array.from(fragment.querySelectorAll('span, strong, b, em, i, u, s, strike, del'));
  tags.forEach((node) => {
    const parent = node.parentNode;
    if (!parent) return;
    while (node.firstChild) {
      parent.insertBefore(node.firstChild, node);
    }
    parent.removeChild(node);
  });
}

function readSelectionFormat(range, rootEl) {
  const defaults = {
    sizeEm: 1,
    color: '',
    fontId: '',
    bold: false,
    italic: false,
    underline: false,
    strike: false,
  };
  if (!range || !rootEl) return defaults;

  const anchorNode =
    range.startContainer.nodeType === 3
      ? range.startContainer.parentElement
      : range.startContainer;
  if (!anchorNode || !rootEl.contains(anchorNode)) return defaults;

  let cur = anchorNode;
  const result = { ...defaults };

  while (cur && cur !== rootEl) {
    const tag = cur.tagName?.toLowerCase();
    if (tag === 'strong' || tag === 'b') result.bold = true;
    if (tag === 'em' || tag === 'i') result.italic = true;
    if (tag === 'u') result.underline = true;
    if (tag === 's' || tag === 'strike' || tag === 'del') result.strike = true;
    if (tag === 'span') {
      const sizeAttr = cur.getAttribute('data-rn-size');
      const colorAttr = cur.getAttribute('data-rn-color');
      const fontAttr = cur.getAttribute('data-rn-font');
      if (sizeAttr && result.sizeEm === 1) result.sizeEm = clampWordEm(sizeAttr);
      if (colorAttr && !result.color) result.color = sanitizeHexColor(colorAttr);
      if (fontAttr && !result.fontId) result.fontId = sanitizeFontId(fontAttr);
    }
    cur = cur.parentElement;
  }

  return result;
}

function getSelectionDisplayRect(range) {
  const rect = range.getBoundingClientRect();
  if (rect && (rect.width > 0 || rect.height > 0)) return rect;
  const rects = range.getClientRects();
  if (rects && rects.length > 0) return rects[0];
  return null;
}

/**
 * Rich editable resume field that displays a floating Word-style Mini Toolbar
 * (Font Style, Font Size, B/I/U/S, Text Color, Clear) whenever text/data is selected.
 */
export function RichWordInput({
  value = '',
  onChange,
  multiline = false,
  rows = 3,
  placeholder = '',
  className = '',
  ariaLabel,
}) {
  const editorRef = useRef(null);
  const toolbarRef = useRef(null);
  const focusedRef = useRef(false);
  const savedRangeRef = useRef(null);
  const lastEmittedRef = useRef(value);
  const lastHtmlRef = useRef('');

  const [subMenu, setSubMenu] = useState(null); // null | 'font' | 'size' | 'color'
  const [selectionState, setSelectionState] = useState({
    open: false,
    top: 0,
    left: 0,
    format: {
      sizeEm: 1,
      color: '',
      fontId: '',
      bold: false,
      italic: false,
      underline: false,
      strike: false,
    },
  });

  const normalizedIncomingHtml = normalizeRichFieldToHtml(value, { multiline });

  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (!focusedRef.current && lastHtmlRef.current !== normalizedIncomingHtml) {
      el.innerHTML = normalizedIncomingHtml;
      lastHtmlRef.current = normalizedIncomingHtml;
      lastEmittedRef.current = value;
      return;
    }
    if (focusedRef.current && value !== lastEmittedRef.current) {
      el.innerHTML = normalizedIncomingHtml;
      lastHtmlRef.current = normalizedIncomingHtml;
      lastEmittedRef.current = value;
    }
  }, [normalizedIncomingHtml, value]);

  const emitCleaned = useCallback(() => {
    const el = editorRef.current;
    if (!el) return;
    const cleaned = sanitizeInlineRichHtml(el.innerHTML, { multiline });
    lastHtmlRef.current = normalizeRichFieldToHtml(cleaned, { multiline });
    lastEmittedRef.current = cleaned;
    onChange(cleaned);
  }, [multiline, onChange]);

  const hideToolbar = useCallback(() => {
    setSubMenu(null);
    setSelectionState((prev) => (prev.open ? { ...prev, open: false } : prev));
  }, []);

  const syncSelectionToolbar = useCallback(() => {
    const el = editorRef.current;
    if (!el) return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) {
      hideToolbar();
      return;
    }
    const range = sel.getRangeAt(0);
    if (
      range.collapsed ||
      !el.contains(range.commonAncestorContainer) ||
      !range.toString().trim()
    ) {
      savedRangeRef.current = null;
      hideToolbar();
      return;
    }

    savedRangeRef.current = range.cloneRange();
    const rect = getSelectionDisplayRect(range);
    if (!rect) return;

    const barW = Math.min(352, window.innerWidth - 16);
    const barH = 86;
    const margin = 8;

    let left = rect.left + rect.width / 2 - barW / 2;
    left = Math.max(margin, Math.min(window.innerWidth - barW - margin, left));

    let top = rect.top - barH - 10;
    if (top < margin) {
      top = Math.min(window.innerHeight - barH - margin, rect.bottom + 10);
    }

    setSelectionState({
      open: true,
      top,
      left,
      format: readSelectionFormat(range, el),
    });
  }, [hideToolbar]);

  useEffect(() => {
    if (!selectionState.open) return undefined;

    const handleDocPointerDown = (e) => {
      if (toolbarRef.current?.contains(e.target)) return;
      if (editorRef.current?.contains(e.target)) return;
      hideToolbar();
    };

    const handleSelectionChange = () => {
      const active = document.activeElement;
      if (toolbarRef.current?.contains(active)) return;
      if (active === editorRef.current) {
        requestAnimationFrame(syncSelectionToolbar);
      }
    };

    const handleScrollOrResize = () => syncSelectionToolbar();

    document.addEventListener('mousedown', handleDocPointerDown);
    document.addEventListener('selectionchange', handleSelectionChange);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);
    return () => {
      document.removeEventListener('mousedown', handleDocPointerDown);
      document.removeEventListener('selectionchange', handleSelectionChange);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
    };
  }, [selectionState.open, hideToolbar, syncSelectionToolbar]);

  const applyFormatPatch = (patchOrClear) => {
    const el = editorRef.current;
    if (!el) return;

    const sel = window.getSelection();
    let range = null;

    if (
      sel &&
      sel.rangeCount > 0 &&
      !sel.getRangeAt(0).collapsed &&
      el.contains(sel.getRangeAt(0).commonAncestorContainer)
    ) {
      range = sel.getRangeAt(0);
    } else if (savedRangeRef.current && el.contains(savedRangeRef.current.commonAncestorContainer)) {
      range = savedRangeRef.current.cloneRange();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }

    if (!range || range.collapsed || !range.toString().trim()) return;

    const currentFmt = readSelectionFormat(range, el);
    const nextFmt =
      patchOrClear === 'clear'
        ? {
            sizeEm: 1,
            color: '',
            fontId: '',
            bold: false,
            italic: false,
            underline: false,
            strike: false,
          }
        : {
            ...currentFmt,
            ...patchOrClear,
          };

    const cleanSize = clampWordEm(nextFmt.sizeEm);
    const hasSize = Math.abs(cleanSize - 1) >= 0.02;
    const cleanColor = sanitizeHexColor(nextFmt.color);
    const cleanFont = sanitizeFontId(nextFmt.fontId);
    const fontMeta = cleanFont ? resolveCustomFontMeta(cleanFont) : null;

    const fragment = range.extractContents();
    unwrapAllFormatting(fragment);

    let rootNode = fragment;

    if (hasSize || cleanColor || fontMeta) {
      const span = document.createElement('span');
      if (hasSize) {
        span.setAttribute('data-rn-size', `${cleanSize}em`);
        span.style.fontSize = `${cleanSize}em`;
      }
      if (cleanColor) {
        span.setAttribute('data-rn-color', cleanColor);
        span.style.color = cleanColor;
      }
      if (fontMeta) {
        span.setAttribute('data-rn-font', cleanFont);
        span.style.fontFamily = fontMeta.cssFamily;
        if (fontMeta.fontWeight) span.style.fontWeight = String(fontMeta.fontWeight);
        if (fontMeta.fontStyle) span.style.fontStyle = fontMeta.fontStyle;
      }
      span.appendChild(rootNode);
      rootNode = span;
    }

    if (nextFmt.strike) {
      const s = document.createElement('s');
      s.appendChild(rootNode);
      rootNode = s;
    }
    if (nextFmt.underline) {
      const u = document.createElement('u');
      u.appendChild(rootNode);
      rootNode = u;
    }
    if (nextFmt.italic) {
      const em = document.createElement('em');
      em.appendChild(rootNode);
      rootNode = em;
    }
    if (nextFmt.bold) {
      const strong = document.createElement('strong');
      strong.appendChild(rootNode);
      rootNode = strong;
    }

    let firstInserted = null;
    let lastInserted = null;

    if (rootNode === fragment) {
      firstInserted = fragment.firstChild;
      lastInserted = fragment.lastChild;
      range.insertNode(fragment);
    } else {
      firstInserted = rootNode;
      lastInserted = rootNode;
      range.insertNode(rootNode);
    }

    if (firstInserted && lastInserted && sel) {
      const newRange = document.createRange();
      if (firstInserted === lastInserted && firstInserted.nodeType === 1) {
        newRange.selectNodeContents(firstInserted);
      } else {
        newRange.setStartBefore(firstInserted);
        newRange.setEndAfter(lastInserted);
      }
      sel.removeAllRanges();
      sel.addRange(newRange);
      savedRangeRef.current = newRange.cloneRange();
    }

    emitCleaned();
    requestAnimationFrame(syncSelectionToolbar);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      if (!multiline) {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0) return;
      const range = sel.getRangeAt(0);
      range.deleteContents();
      const br = document.createElement('br');
      range.insertNode(br);
      const nextRange = document.createRange();
      nextRange.setStartAfter(br);
      nextRange.collapse(true);
      sel.removeAllRanges();
      sel.addRange(nextRange);
      emitCleaned();
      hideToolbar();
    } else if (e.key === 'Escape') {
      hideToolbar();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const plain = e.clipboardData?.getData('text/plain') || '';
    const textToInsert = multiline ? plain : plain.replace(/\r?\n+/g, ' ');
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    range.deleteContents();
    if (multiline && textToInsert.includes('\n')) {
      const parts = textToInsert.split(/\r?\n/);
      const frag = document.createDocumentFragment();
      parts.forEach((part, idx) => {
        if (idx > 0) frag.appendChild(document.createElement('br'));
        frag.appendChild(document.createTextNode(part));
      });
      range.insertNode(frag);
      range.collapse(false);
    } else {
      const textNode = document.createTextNode(textToInsert);
      range.insertNode(textNode);
      const nextRange = document.createRange();
      nextRange.setStartAfter(textNode);
      nextRange.collapse(true);
      sel.removeAllRanges();
      sel.addRange(nextRange);
    }
    emitCleaned();
    hideToolbar();
  };

  const fmt = selectionState.format;
  const activePt = emToDisplayPt(fmt.sizeEm);
  const activeFontOpt = CUSTOM_FONT_OPTIONS.find((f) => f.id === fmt.fontId);
  const fontDisplayLabel = activeFontOpt
    ? activeFontOpt.label.split(' (')[0]
    : 'Font Style';

  return (
    <>
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline={multiline}
        aria-label={ariaLabel || placeholder}
        data-placeholder={placeholder}
        onFocus={() => {
          focusedRef.current = true;
        }}
        onBlur={() => {
          focusedRef.current = false;
          emitCleaned();
          setTimeout(() => {
            if (!toolbarRef.current?.contains(document.activeElement)) {
              hideToolbar();
            }
          }, 120);
        }}
        onInput={() => {
          emitCleaned();
          requestAnimationFrame(syncSelectionToolbar);
        }}
        onMouseUp={() => requestAnimationFrame(syncSelectionToolbar)}
        onKeyUp={() => requestAnimationFrame(syncSelectionToolbar)}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        style={multiline ? { minHeight: `${Math.max(2, rows) * 1.5}rem` } : undefined}
        className={`${className} rich-word-editor focus:outline-none whitespace-pre-wrap break-words`}
      />

      {selectionState.open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={toolbarRef}
            role="toolbar"
            aria-label="Word formatting toolbar"
            onMouseDown={(e) => {
              if (e.target.tagName !== 'INPUT') {
                e.preventDefault();
              }
            }}
            style={{ top: selectionState.top, left: selectionState.left }}
            className="fixed z-[95] w-[352px] max-w-[calc(100vw-16px)] rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 shadow-[0_20px_50px_-12px_rgba(8,13,43,0.42)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)] p-2 space-y-1.5 select-none animate-fade-up-fast"
          >
            {/* Row 1: Font Style Dropdown + Font Size Dropdown + A+ / A- */}
            <div className="flex items-center gap-1.5 relative">
              <button
                type="button"
                onClick={() => setSubMenu((prev) => (prev === 'font' ? null : 'font'))}
                className="flex-1 min-w-0 flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-[11.5px] font-semibold text-[#080D2B] dark:text-white hover:border-[#268BFF] cursor-pointer"
                title="Change selected text font"
              >
                <span
                  className="truncate"
                  style={
                    activeFontOpt
                      ? { fontFamily: activeFontOpt.cssFamily }
                      : undefined
                  }
                >
                  {fontDisplayLabel}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => setSubMenu((prev) => (prev === 'size' ? null : 'size'))}
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-[11.5px] font-mono font-bold text-[#080D2B] dark:text-white hover:border-[#268BFF] cursor-pointer shrink-0"
                title="Choose font size"
              >
                <span>{activePt}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              <button
                type="button"
                onClick={() =>
                  applyFormatPatch({ sizeEm: clampWordEm(fmt.sizeEm + WORD_SIZE_STEP) })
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
                  applyFormatPatch({ sizeEm: clampWordEm(fmt.sizeEm - WORD_SIZE_STEP) })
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

            {/* Row 2: B / I / U / S + Word Color A + Clear */}
            <div className="flex items-center justify-between gap-1 pt-1 border-t border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => applyFormatPatch({ bold: !fmt.bold })}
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
                  onClick={() => applyFormatPatch({ italic: !fmt.italic })}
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
                  onClick={() => applyFormatPatch({ underline: !fmt.underline })}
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
                  onClick={() => applyFormatPatch({ strike: !fmt.strike })}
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

                {/* Word-style Font Color Button */}
                <button
                  type="button"
                  onClick={() => setSubMenu((prev) => (prev === 'color' ? null : 'color'))}
                  title="Font Color"
                  aria-label="Font Color"
                  className={`h-7 px-2 rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    subMenu === 'color'
                      ? 'bg-[#268BFF]/15 text-[#268BFF] dark:text-[#38D0FF]'
                      : 'text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10'
                  }`}
                >
                  <span className="flex flex-col items-center leading-none">
                    <span className="text-[12px] font-extrabold">A</span>
                    <span
                      className="w-3.5 h-[3px] rounded-full mt-[1px]"
                      style={{ backgroundColor: fmt.color || '#E11D48' }}
                    />
                  </span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => applyFormatPatch('clear')}
                title="Clear formatting"
                aria-label="Clear formatting"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-500 dark:text-slate-300 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors cursor-pointer"
              >
                <Eraser className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>

            {/* Submenu: Font Family Picker */}
            {subMenu === 'font' && (
              <div className="mt-1 p-1.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 max-h-52 overflow-y-auto clean-scrollbar space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    applyFormatPatch({ fontId: '' });
                    setSubMenu(null);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                    !fmt.fontId
                      ? 'bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF]'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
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
                            applyFormatPatch({ fontId: opt.id });
                            setSubMenu(null);
                          }}
                          style={{
                            fontFamily: opt.cssFamily,
                            fontWeight: opt.fontWeight || 'normal',
                            fontStyle: opt.fontStyle || 'normal',
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-1 rounded-lg text-xs text-left cursor-pointer ${
                            active
                              ? 'bg-[#268BFF] text-white'
                              : 'text-[#080D2B] dark:text-slate-100 hover:bg-white dark:hover:bg-white/10'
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
            )}

            {/* Submenu: Word Point Font Sizes */}
            {subMenu === 'size' && (
              <div className="mt-1 p-1.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 grid grid-cols-5 gap-1">
                {WORD_PT_PRESETS.map((preset) => {
                  const active = Math.abs(fmt.sizeEm - preset.em) < 0.04;
                  return (
                    <button
                      key={preset.pt}
                      type="button"
                      onClick={() => {
                        applyFormatPatch({ sizeEm: preset.em });
                        setSubMenu(null);
                      }}
                      className={`py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#268BFF] text-white shadow-2xs'
                          : 'bg-white dark:bg-[#0B1442] text-[#080D2B] dark:text-white border border-slate-200/80 dark:border-white/15 hover:border-[#268BFF]'
                      }`}
                    >
                      {preset.pt}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Submenu: Font Color Swatches + Custom Color */}
            {subMenu === 'color' && (
              <div className="mt-1 p-2 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 space-y-2">
                <div className="grid grid-cols-8 gap-1.5">
                  {WORD_COLOR_SWATCHES.map((hex) => {
                    const active = fmt.color === hex;
                    return (
                      <button
                        key={hex}
                        type="button"
                        title={hex}
                        onClick={() => {
                          applyFormatPatch({ color: hex });
                          setSubMenu(null);
                        }}
                        style={{ backgroundColor: hex }}
                        className={`w-full h-5.5 rounded-md border cursor-pointer transition-transform ${
                          active
                            ? 'border-white ring-2 ring-[#268BFF] scale-115'
                            : 'border-slate-300/80 dark:border-white/25 hover:scale-110'
                        }`}
                      />
                    );
                  })}
                </div>
                <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-200/80 dark:border-white/10">
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                    <input
                      type="color"
                      value={fmt.color || '#268BFF'}
                      onChange={(e) => applyFormatPatch({ color: e.target.value })}
                      className="w-5 h-5 rounded border-0 bg-transparent cursor-pointer p-0"
                    />
                    <span>Custom Color</span>
                  </label>
                  {fmt.color && (
                    <button
                      type="button"
                      onClick={() => {
                        applyFormatPatch({ color: '' });
                        setSubMenu(null);
                      }}
                      className="text-[11px] font-semibold text-slate-500 hover:text-rose-500 cursor-pointer"
                    >
                      Automatic
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}
