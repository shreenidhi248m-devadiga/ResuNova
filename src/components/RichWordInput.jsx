import { useCallback, useEffect, useRef } from 'react';
import {
  applyFormatToRange,
  normalizeRichFieldToHtml,
  readFormatFromRange,
  sanitizeInlineRichHtml,
} from '../utils/richText';

function getSelectionDisplayRect(range) {
  const rect = range.getBoundingClientRect();
  if (rect && (rect.width > 0 || rect.height > 0)) return rect;
  const rects = range.getClientRects();
  if (rects && rects.length > 0) return rects[0];
  return null;
}

/**
 * Editable resume field with rich inline styling support.
 * Reports active non-collapsed selections to the MS Word Ribbon & Mini Toolbar controller.
 */
export function RichWordInput({
  value = '',
  onChange,
  onWordSelection,
  multiline = false,
  rows = 3,
  placeholder = '',
  className = '',
  ariaLabel,
}) {
  const editorRef = useRef(null);
  const focusedRef = useRef(false);
  const savedRangeRef = useRef(null);
  const lastEmittedRef = useRef(value);
  const lastHtmlRef = useRef('');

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

  const applyFormatPatch = useCallback(
    (action) => {
      const el = editorRef.current;
      if (!el) return null;

      const sel = window.getSelection();
      let range = null;

      if (
        sel &&
        sel.rangeCount > 0 &&
        !sel.getRangeAt(0).collapsed &&
        el.contains(sel.getRangeAt(0).commonAncestorContainer)
      ) {
        range = sel.getRangeAt(0);
      } else if (
        savedRangeRef.current &&
        el.contains(savedRangeRef.current.commonAncestorContainer)
      ) {
        range = savedRangeRef.current.cloneRange();
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }

      if (!range || range.collapsed || !range.toString().trim()) return null;

      const nextRange = applyFormatToRange(range, el, action);
      if (nextRange && sel) {
        sel.removeAllRanges();
        sel.addRange(nextRange);
        savedRangeRef.current = nextRange.cloneRange();
      }

      emitCleaned();

      const updatedRect = nextRange ? getSelectionDisplayRect(nextRange) : null;
      const updatedText = nextRange ? nextRange.toString().trim() : '';
      const updatedFormat = nextRange ? readFormatFromRange(nextRange, el) : null;
      return {
        rect: updatedRect,
        selectedText: updatedText,
        format: updatedFormat,
      };
    },
    [emitCleaned],
  );

  const reportSelection = useCallback(() => {
    if (!onWordSelection) return;
    const el = editorRef.current;
    if (!el) return;

    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) {
      savedRangeRef.current = null;
      onWordSelection(null, el);
      return;
    }

    const range = sel.getRangeAt(0);
    const text = range.toString().trim();
    if (range.collapsed || !el.contains(range.commonAncestorContainer) || !text) {
      savedRangeRef.current = null;
      onWordSelection(null, el);
      return;
    }

    savedRangeRef.current = range.cloneRange();
    const rect = getSelectionDisplayRect(range);
    const format = readFormatFromRange(range, el);

    onWordSelection(
      {
        source: 'editor',
        ownerEl: el,
        rect,
        selectedText: text,
        format,
        applyFormat: applyFormatPatch,
      },
      el,
    );
  }, [applyFormatPatch, onWordSelection]);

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
      onWordSelection?.(null, editorRef.current);
    } else if (e.key === 'Escape') {
      onWordSelection?.(null, editorRef.current);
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
    onWordSelection?.(null, editorRef.current);
  };

  return (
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
      }}
      onInput={() => {
        emitCleaned();
        requestAnimationFrame(reportSelection);
      }}
      onMouseUp={() => requestAnimationFrame(reportSelection)}
      onKeyUp={() => requestAnimationFrame(reportSelection)}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      style={multiline ? { minHeight: `${Math.max(2, rows) * 1.5}rem` } : undefined}
      className={`${className} rich-word-editor focus:outline-none whitespace-pre-wrap break-words`}
    />
  );
}
