import { useCallback, useEffect, useRef, useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import {
  WORD_SIZE_MAX,
  WORD_SIZE_MIN,
  WORD_SIZE_STEP,
  clampWordEm,
  normalizeRichFieldToHtml,
  sanitizeInlineRichHtml,
} from '../utils/richText';

const WORD_BOUNDARY_RE = /[\s.,;:!?()[\]{}"']/;

function findWordRangeAtCaret(range) {
  if (!range || !range.collapsed) return range;
  let node = range.startContainer;
  let offset = range.startOffset;

  if (node.nodeType === 1) {
    const prevChild = node.childNodes[Math.max(0, offset - 1)] || node.childNodes[offset];
    if (prevChild && prevChild.nodeType === 3) {
      node = prevChild;
      offset = prevChild.nodeValue?.length || 0;
    } else if (prevChild && prevChild.firstChild?.nodeType === 3) {
      node = prevChild.firstChild;
      offset = node.nodeValue?.length || 0;
    }
  }

  if (node.nodeType !== 3) return range;

  const text = node.nodeValue || '';
  if (!text) return range;

  let start = offset;
  let end = offset;

  if (start > 0 && WORD_BOUNDARY_RE.test(text[start] || '') && !WORD_BOUNDARY_RE.test(text[start - 1])) {
    start -= 1;
    end = start + 1;
  }

  while (start > 0 && !WORD_BOUNDARY_RE.test(text[start - 1])) {
    start -= 1;
  }
  while (end < text.length && !WORD_BOUNDARY_RE.test(text[end])) {
    end += 1;
  }

  if (end <= start) return range;

  const wordRange = document.createRange();
  wordRange.setStart(node, start);
  wordRange.setEnd(node, end);
  return wordRange;
}

function getEmForElement(el) {
  if (!el || typeof el.closest !== 'function') return 1;
  const sized = el.closest('[data-rn-size]');
  if (!sized) return 1;
  return clampWordEm(sized.getAttribute('data-rn-size'));
}

function unwrapNestedSizeSpans(rootFragment) {
  const spans = Array.from(rootFragment.querySelectorAll('[data-rn-size]'));
  spans.forEach((span) => {
    const parent = span.parentNode;
    if (!parent) return;
    while (span.firstChild) {
      parent.insertBefore(span.firstChild, span);
    }
    parent.removeChild(span);
  });
}

function getCaretTargetInfo(rootEl) {
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0 || !rootEl) {
    return { label: '', sizeEm: 1, hasTarget: false };
  }
  const rawRange = sel.getRangeAt(0);
  if (!rootEl.contains(rawRange.commonAncestorContainer)) {
    return { label: '', sizeEm: 1, hasTarget: false };
  }

  const effectiveRange = rawRange.collapsed ? findWordRangeAtCaret(rawRange) : rawRange;
  const selectedText = effectiveRange.toString().trim();
  const anchorEl =
    effectiveRange.startContainer.nodeType === 3
      ? effectiveRange.startContainer.parentElement
      : effectiveRange.startContainer;

  const sizeEm = getEmForElement(anchorEl);
  const shortLabel =
    selectedText.length > 16 ? `${selectedText.slice(0, 14)}…` : selectedText;

  return {
    label: shortLabel,
    sizeEm,
    hasTarget: Boolean(selectedText),
  };
}

/**
 * Editable resume field supporting per-word font sizing (A- / A+ / Reset) without showing raw HTML tags.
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
  const focusedRef = useRef(false);
  const lastEmittedRef = useRef(value);
  const lastHtmlRef = useRef('');
  const [focused, setFocused] = useState(false);
  const [targetInfo, setTargetInfo] = useState({ label: '', sizeEm: 1, hasTarget: false });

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
    // Only replace DOM while focused if value changed externally (e.g., Smart Rewrite or template switch)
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

  const refreshSelectionInfo = useCallback(() => {
    setTargetInfo(getCaretTargetInfo(editorRef.current));
  }, []);

  const applyWordSize = (modeOrDelta) => {
    const el = editorRef.current;
    if (!el) return;

    if (document.activeElement !== el) {
      el.focus();
    }

    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;

    const rawRange = sel.getRangeAt(0);
    if (!el.contains(rawRange.commonAncestorContainer)) return;

    let workRange = rawRange.collapsed ? findWordRangeAtCaret(rawRange) : rawRange.cloneRange();
    if (!workRange || workRange.collapsed || !workRange.toString().trim()) {
      return;
    }

    const startParent =
      workRange.startContainer.nodeType === 3
        ? workRange.startContainer.parentElement
        : workRange.startContainer;
    const currentEm = getEmForElement(startParent);

    const nextEm =
      modeOrDelta === 'reset'
        ? 1
        : clampWordEm(currentEm + modeOrDelta);

    // If wrapping the exact full contents of an existing size span, update in place cleanly
    const existingSizedSpan =
      startParent && typeof startParent.closest === 'function'
        ? startParent.closest('[data-rn-size]')
        : null;

    if (
      existingSizedSpan &&
      el.contains(existingSizedSpan) &&
      existingSizedSpan.textContent?.trim() === workRange.toString().trim()
    ) {
      if (Math.abs(nextEm - 1) < 0.02) {
        const parent = existingSizedSpan.parentNode;
        const firstInserted = existingSizedSpan.firstChild;
        const lastInserted = existingSizedSpan.lastChild;
        while (existingSizedSpan.firstChild) {
          parent.insertBefore(existingSizedSpan.firstChild, existingSizedSpan);
        }
        parent.removeChild(existingSizedSpan);
        if (firstInserted && lastInserted) {
          const restored = document.createRange();
          restored.setStartBefore(firstInserted);
          restored.setEndAfter(lastInserted);
          sel.removeAllRanges();
          sel.addRange(restored);
        }
      } else {
        existingSizedSpan.setAttribute('data-rn-size', `${nextEm}em`);
        existingSizedSpan.style.fontSize = `${nextEm}em`;
        const restored = document.createRange();
        restored.selectNodeContents(existingSizedSpan);
        sel.removeAllRanges();
        sel.addRange(restored);
      }
      emitCleaned();
      refreshSelectionInfo();
      return;
    }

    const fragment = workRange.extractContents();
    unwrapNestedSizeSpans(fragment);

    if (Math.abs(nextEm - 1) < 0.02) {
      const marker = document.createElement('span');
      marker.appendChild(fragment);
      const firstChild = marker.firstChild;
      const lastChild = marker.lastChild;
      workRange.insertNode(marker);
      const parent = marker.parentNode;
      while (marker.firstChild) {
        parent.insertBefore(marker.firstChild, marker);
      }
      parent.removeChild(marker);
      if (firstChild && lastChild) {
        const nextRange = document.createRange();
        nextRange.setStartBefore(firstChild);
        nextRange.setEndAfter(lastChild);
        sel.removeAllRanges();
        sel.addRange(nextRange);
      }
    } else {
      const span = document.createElement('span');
      span.setAttribute('data-rn-size', `${nextEm}em`);
      span.style.fontSize = `${nextEm}em`;
      span.appendChild(fragment);
      workRange.insertNode(span);
      const nextRange = document.createRange();
      nextRange.selectNodeContents(span);
      sel.removeAllRanges();
      sel.addRange(nextRange);
    }

    emitCleaned();
    refreshSelectionInfo();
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
  };

  const percent = Math.round(targetInfo.sizeEm * 100);
  const canSmaller = targetInfo.hasTarget && targetInfo.sizeEm > WORD_SIZE_MIN + 0.01;
  const canBigger = targetInfo.hasTarget && targetInfo.sizeEm < WORD_SIZE_MAX - 0.01;
  const isResized = Math.abs(targetInfo.sizeEm - 1) >= 0.02;

  return (
    <div className="relative group/richword">
      {focused && (
        <div
          onMouseDown={(e) => e.preventDefault()}
          className="mb-1.5 flex items-center justify-between gap-2 px-2.5 py-1 rounded-xl bg-[#080D2B] dark:bg-[#13205E] text-white text-[11px] shadow-md border border-white/15"
        >
          <span className="truncate text-slate-300 font-medium">
            {targetInfo.hasTarget ? (
              <>
                Word:{' '}
                <strong className="text-white font-semibold">
                  {targetInfo.label}
                </strong>
              </>
            ) : (
              'Click or select any word to resize'
            )}
          </span>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => applyWordSize(-WORD_SIZE_STEP)}
              disabled={!canSmaller}
              title="Make selected word smaller"
              aria-label="Make selected word smaller"
              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:cursor-not-allowed font-bold cursor-pointer transition-colors"
            >
              <Minus className="w-2.5 h-2.5" />
              <span>A-</span>
            </button>

            <span className="px-1.5 font-mono font-bold text-cyan-200 tabular-nums min-w-[38px] text-center">
              {percent}%
            </span>

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => applyWordSize(WORD_SIZE_STEP)}
              disabled={!canBigger}
              title="Make selected word bigger"
              aria-label="Make selected word bigger"
              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-110 disabled:opacity-35 disabled:cursor-not-allowed font-bold cursor-pointer transition-all"
            >
              <span>A+</span>
              <Plus className="w-2.5 h-2.5" />
            </button>

            {isResized && (
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => applyWordSize('reset')}
                title="Reset word to 100%"
                aria-label="Reset word to 100%"
                className="p-0.5 rounded-md text-slate-300 hover:text-white hover:bg-white/15 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      )}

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
          setFocused(true);
          requestAnimationFrame(refreshSelectionInfo);
        }}
        onBlur={() => {
          focusedRef.current = false;
          setFocused(false);
          emitCleaned();
        }}
        onInput={() => {
          emitCleaned();
          refreshSelectionInfo();
        }}
        onMouseUp={refreshSelectionInfo}
        onKeyUp={refreshSelectionInfo}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        style={multiline ? { minHeight: `${Math.max(2, rows) * 1.5}rem` } : undefined}
        className={`${className} rich-word-editor focus:outline-none ${
          multiline ? 'whitespace-pre-wrap break-words' : 'whitespace-pre-wrap break-words'
        }`}
      />
    </div>
  );
}
