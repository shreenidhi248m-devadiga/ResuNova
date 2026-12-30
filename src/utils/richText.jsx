import React from 'react';
import { CUSTOM_FONT_OPTIONS, resolveCustomFontMeta } from '../data/fonts';

export const WORD_SIZE_MIN = 0.65;
export const WORD_SIZE_MAX = 2.6;
export const WORD_SIZE_STEP = 0.15;

export const WORD_PT_PRESETS = [
  { pt: 8, em: 0.7 },
  { pt: 9, em: 0.78 },
  { pt: 10, em: 0.87 },
  { pt: 11, em: 1.0 },
  { pt: 12, em: 1.08 },
  { pt: 14, em: 1.22 },
  { pt: 16, em: 1.4 },
  { pt: 18, em: 1.56 },
  { pt: 20, em: 1.74 },
  { pt: 22, em: 1.91 },
  { pt: 24, em: 2.08 },
  { pt: 28, em: 2.4 },
];

export const WORD_COLOR_SWATCHES = [
  '#080D2B', '#1E293B', '#475569', '#64748B', '#FFFFFF',
  '#268BFF', '#0284C7', '#4F46E5', '#743BFF', '#EC4899',
  '#059669', '#0D9488', '#D97706', '#EA580C', '#E11D48',
];

export const WORD_HIGHLIGHT_SWATCHES = [
  { name: 'Yellow', hex: '#FEF08A' },
  { name: 'Bright Green', hex: '#BBF7D0' },
  { name: 'Cyan', hex: '#BAE6FD' },
  { name: 'Pink', hex: '#FBCFE8' },
  { name: 'Lavender', hex: '#E9D5FF' },
  { name: 'Orange', hex: '#FED7AA' },
];

export const WORD_CASE_MODES = [
  { id: 'sentence', label: 'Sentence case.' },
  { id: 'lower', label: 'lowercase' },
  { id: 'upper', label: 'UPPERCASE' },
  { id: 'title', label: 'Capitalize Each Word' },
];

export function clampWordEm(value) {
  const num = typeof value === 'string' ? parseFloat(value.replace(/em$/i, '')) : Number(value);
  if (!Number.isFinite(num) || num <= 0) return 1;
  return Number(Math.max(WORD_SIZE_MIN, Math.min(WORD_SIZE_MAX, num)).toFixed(2));
}

export function emToDisplayPt(em) {
  const clamped = clampWordEm(em);
  const nearest = WORD_PT_PRESETS.reduce((best, item) =>
    Math.abs(item.em - clamped) < Math.abs(best.em - clamped) ? item : best,
  );
  if (Math.abs(nearest.em - clamped) < 0.045) return nearest.pt;
  return Math.round(clamped * 11);
}

export function sanitizeHexColor(input) {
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
  return '';
}

export function sanitizeFontId(input) {
  const clean = String(input || '').trim();
  if (!clean) return '';
  return CUSTOM_FONT_OPTIONS.some((f) => f.id === clean) ? clean : '';
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Strips inline formatting tags down to plain readable text for word counts, checks, and alt text.
 */
export function stripRichText(value) {
  const str = String(value ?? '');
  if (!str) return '';
  if (!str.includes('<') && !str.includes('&')) return str;
  if (typeof document !== 'undefined') {
    const tmp = document.createElement('div');
    tmp.innerHTML = str.replace(/<br\s*\/?>/gi, '\n');
    return (tmp.textContent || tmp.innerText || '').replace(/\u00A0/g, ' ');
  }
  return str
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"');
}

function buildCleanSpanHtml(el, inner) {
  const sizeAttr = el.getAttribute('data-rn-size') || el.style?.fontSize || '';
  const colorAttr = el.getAttribute('data-rn-color') || '';
  const bgAttr = el.getAttribute('data-rn-bg') || '';
  const fontAttr = sanitizeFontId(el.getAttribute('data-rn-font') || '');

  const em = sizeAttr && /em$/i.test(sizeAttr.trim()) ? clampWordEm(sizeAttr) : 1;
  const hasSize = Math.abs(em - 1) >= 0.02;
  const cleanColor = sanitizeHexColor(colorAttr);
  const cleanBg = sanitizeHexColor(bgAttr);
  const fontMeta = fontAttr ? resolveCustomFontMeta(fontAttr) : null;

  if (!hasSize && !cleanColor && !cleanBg && !fontMeta) {
    return inner;
  }

  const attrs = [];
  const styles = [];
  if (hasSize) {
    attrs.push(`data-rn-size="${em}em"`);
    styles.push(`font-size: ${em}em`);
  }
  if (cleanColor) {
    attrs.push(`data-rn-color="${cleanColor}"`);
    styles.push(`color: ${cleanColor}`);
  }
  if (cleanBg) {
    attrs.push(`data-rn-bg="${cleanBg}"`);
    styles.push(`background-color: ${cleanBg}; border-radius: 2px; padding: 0 2px`);
  }
  if (fontMeta) {
    attrs.push(`data-rn-font="${fontAttr}"`);
    styles.push(`font-family: ${fontMeta.cssFamily.replace(/"/g, "'")}`);
    if (fontMeta.fontWeight) styles.push(`font-weight: ${fontMeta.fontWeight}`);
    if (fontMeta.fontStyle) styles.push(`font-style: ${fontMeta.fontStyle}`);
  }

  return `<span ${attrs.join(' ')} style="${styles.join('; ')}">${inner}</span>`;
}

function serializeCleanNodes(node, multiline) {
  let out = '';
  node.childNodes.forEach((child) => {
    if (child.nodeType === 3) {
      out += escapeHtml((child.nodeValue || '').replace(/\u00A0/g, ' '));
      return;
    }
    if (child.nodeType !== 1) return;

    const tag = child.tagName.toLowerCase();
    if (tag === 'br') {
      out += multiline ? '<br />' : ' ';
      return;
    }

    const inner = serializeCleanNodes(child, multiline);
    if (!inner) return;

    if (tag === 'div' || tag === 'p') {
      if (out && multiline && !out.endsWith('<br />')) {
        out += '<br />';
      }
      out += inner;
      return;
    }

    if (tag === 'b' || tag === 'strong') {
      out += `<strong>${inner}</strong>`;
      return;
    }

    if (tag === 'i' || tag === 'em') {
      out += `<em>${inner}</em>`;
      return;
    }

    if (tag === 'u') {
      out += `<u>${inner}</u>`;
      return;
    }

    if (tag === 's' || tag === 'strike' || tag === 'del') {
      out += `<s>${inner}</s>`;
      return;
    }

    if (tag === 'span') {
      out += buildCleanSpanHtml(child, inner);
      return;
    }

    out += inner;
  });
  return out;
}

/**
 * Sanitizes contentEditable HTML so only safe word sizes, colors, highlights, fonts, B/I/U/S, and <br /> remain.
 * Returns a plain unescaped string whenever no formatting tags are present.
 */
export function sanitizeInlineRichHtml(rawHtml, { multiline = false } = {}) {
  if (typeof document === 'undefined') return stripRichText(rawHtml);
  const root = document.createElement('div');
  root.innerHTML = String(rawHtml || '');
  const cleaned = serializeCleanNodes(root, multiline)
    .replace(/(<br \/>)+$/g, '')
    .trimEnd();

  if (!/<(span|strong|em|u|s|br)\b/i.test(cleaned)) {
    return stripRichText(cleaned);
  }
  return cleaned;
}

/**
 * Converts a stored value (plain text or sanitized rich HTML) into HTML safe for contentEditable.
 */
export function normalizeRichFieldToHtml(value, { multiline = false } = {}) {
  const str = String(value ?? '');
  if (!str) return '';
  if (/<(span|strong|em|b|i|u|s|br)\b/i.test(str)) {
    return str.replace(/\r?\n/g, multiline ? '<br />' : ' ');
  }
  const escaped = escapeHtml(str);
  return multiline ? escaped.replace(/\r?\n/g, '<br />') : escaped;
}

/**
 * Joins an array of formatted bullet/item strings into a single multiline rich HTML string.
 */
export function joinFormattedLines(lines) {
  if (!Array.isArray(lines) || lines.length === 0) return '';
  return lines
    .map((line) => normalizeRichFieldToHtml(line, { multiline: false }))
    .join('<br />');
}

/**
 * Splits a multiline rich HTML string back into an array of independent formatted line strings,
 * balancing any inline tags that cross line breaks.
 */
export function splitFormattedLines(rawHtml) {
  if (typeof document === 'undefined') {
    return String(rawHtml || '').split(/\r?\n/);
  }
  const container = document.createElement('div');
  container.innerHTML = normalizeRichFieldToHtml(rawHtml, { multiline: true });

  const lines = [''];
  const appendToLast = (chunk) => {
    lines[lines.length - 1] += chunk;
  };

  const walk = (node, openWrappers) => {
    node.childNodes.forEach((child) => {
      if (child.nodeType === 3) {
        appendToLast(escapeHtml((child.nodeValue || '').replace(/\u00A0/g, ' ')));
        return;
      }
      if (child.nodeType !== 1) return;
      const tag = child.tagName.toLowerCase();

      if (tag === 'br') {
        openWrappers
          .slice()
          .reverse()
          .forEach((w) => appendToLast(w.close));
        lines.push('');
        openWrappers.forEach((w) => appendToLast(w.open));
        return;
      }

      if (tag === 'div' || tag === 'p') {
        if (lines[lines.length - 1] !== '') {
          openWrappers
            .slice()
            .reverse()
            .forEach((w) => appendToLast(w.close));
          lines.push('');
          openWrappers.forEach((w) => appendToLast(w.open));
        }
        walk(child, openWrappers);
        return;
      }

      let wrapper = null;
      if (tag === 'span') {
        const probe = buildCleanSpanHtml(child, '__INNER__');
        if (probe !== '__INNER__') {
          const [open, close] = probe.split('__INNER__');
          wrapper = { open, close };
        }
      } else if (tag === 'strong' || tag === 'b') {
        wrapper = { open: '<strong>', close: '</strong>' };
      } else if (tag === 'em' || tag === 'i') {
        wrapper = { open: '<em>', close: '</em>' };
      } else if (tag === 'u') {
        wrapper = { open: '<u>', close: '</u>' };
      } else if (tag === 's' || tag === 'strike' || tag === 'del') {
        wrapper = { open: '<s>', close: '</s>' };
      }

      if (wrapper) {
        appendToLast(wrapper.open);
        walk(child, [...openWrappers, wrapper]);
        appendToLast(wrapper.close);
      } else {
        walk(child, openWrappers);
      }
    });
  };

  walk(container, []);
  return lines.map((line) => sanitizeInlineRichHtml(line, { multiline: false }));
}

export const DEFAULT_WORD_FORMAT = {
  sizeEm: 1,
  color: '',
  bgColor: '',
  fontId: '',
  bold: false,
  italic: false,
  underline: false,
  strike: false,
};

export function readFormatFromRange(range, rootEl) {
  if (!range || !rootEl) return { ...DEFAULT_WORD_FORMAT };

  const anchorNode =
    range.startContainer.nodeType === 3
      ? range.startContainer.parentElement
      : range.startContainer;
  if (!anchorNode || !rootEl.contains(anchorNode)) return { ...DEFAULT_WORD_FORMAT };

  let cur = anchorNode;
  const result = { ...DEFAULT_WORD_FORMAT };

  while (cur && cur !== rootEl) {
    const tag = cur.tagName?.toLowerCase();
    if (tag === 'strong' || tag === 'b') result.bold = true;
    if (tag === 'em' || tag === 'i') result.italic = true;
    if (tag === 'u') result.underline = true;
    if (tag === 's' || tag === 'strike' || tag === 'del') result.strike = true;
    if (tag === 'span') {
      const sizeAttr = cur.getAttribute('data-rn-size');
      const colorAttr = cur.getAttribute('data-rn-color');
      const bgAttr = cur.getAttribute('data-rn-bg');
      const fontAttr = cur.getAttribute('data-rn-font');
      if (sizeAttr && result.sizeEm === 1) result.sizeEm = clampWordEm(sizeAttr);
      if (colorAttr && !result.color) result.color = sanitizeHexColor(colorAttr);
      if (bgAttr && !result.bgColor) result.bgColor = sanitizeHexColor(bgAttr);
      if (fontAttr && !result.fontId) result.fontId = sanitizeFontId(fontAttr);
    }
    cur = cur.parentElement;
  }

  return result;
}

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

function transformFragmentTextCase(fragment, caseMode) {
  const walker = document.createTreeWalker(fragment, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  let n = walker.nextNode();
  while (n) {
    textNodes.push(n);
    n = walker.nextNode();
  }
  let seenSentenceStart = true;
  textNodes.forEach((textNode) => {
    const raw = textNode.nodeValue || '';
    if (caseMode === 'upper') {
      textNode.nodeValue = raw.toUpperCase();
    } else if (caseMode === 'lower') {
      textNode.nodeValue = raw.toLowerCase();
    } else if (caseMode === 'title') {
      textNode.nodeValue = raw.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase());
    } else if (caseMode === 'sentence') {
      const lower = raw.toLowerCase();
      textNode.nodeValue = lower.replace(/([.!?]\s+|^)([a-z])/g, (match, prefix, ch) => {
        if (prefix === '' && !seenSentenceStart) return match;
        seenSentenceStart = false;
        return `${prefix}${ch.toUpperCase()}`;
      });
    }
  });
}

/**
 * Applies a format patch (or 'clear' or { caseMode }) to a DOM Range inside rootEl,
 * returning the newly inserted node range so selection stays preserved.
 */
export function applyFormatToRange(range, rootEl, action) {
  if (!range || !rootEl || range.collapsed) return null;

  if (action && typeof action === 'object' && action.caseMode) {
    const fragment = range.extractContents();
    transformFragmentTextCase(fragment, action.caseMode);
    const marker = document.createElement('span');
    marker.appendChild(fragment);
    const firstChild = marker.firstChild;
    const lastChild = marker.lastChild;
    range.insertNode(marker);
    const parent = marker.parentNode;
    while (marker.firstChild) {
      parent.insertBefore(marker.firstChild, marker);
    }
    parent.removeChild(marker);
    if (firstChild && lastChild) {
      const newRange = document.createRange();
      newRange.setStartBefore(firstChild);
      newRange.setEndAfter(lastChild);
      return newRange;
    }
    return null;
  }

  const currentFmt = readFormatFromRange(range, rootEl);
  const nextFmt =
    action === 'clear'
      ? { ...DEFAULT_WORD_FORMAT }
      : { ...currentFmt, ...action };

  const cleanSize = clampWordEm(nextFmt.sizeEm);
  const hasSize = Math.abs(cleanSize - 1) >= 0.02;
  const cleanColor = sanitizeHexColor(nextFmt.color);
  const cleanBg = sanitizeHexColor(nextFmt.bgColor);
  const cleanFont = sanitizeFontId(nextFmt.fontId);
  const fontMeta = cleanFont ? resolveCustomFontMeta(cleanFont) : null;

  const fragment = range.extractContents();
  unwrapAllFormatting(fragment);

  let rootNode = fragment;

  if (hasSize || cleanColor || cleanBg || fontMeta) {
    const span = document.createElement('span');
    if (hasSize) {
      span.setAttribute('data-rn-size', `${cleanSize}em`);
      span.style.fontSize = `${cleanSize}em`;
    }
    if (cleanColor) {
      span.setAttribute('data-rn-color', cleanColor);
      span.style.color = cleanColor;
    }
    if (cleanBg) {
      span.setAttribute('data-rn-bg', cleanBg);
      span.style.backgroundColor = cleanBg;
      span.style.borderRadius = '2px';
      span.style.padding = '0 2px';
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

  if (firstInserted && lastInserted) {
    const newRange = document.createRange();
    if (firstInserted === lastInserted && firstInserted.nodeType === 1) {
      newRange.selectNodeContents(firstInserted);
    } else {
      newRange.setStartBefore(firstInserted);
      newRange.setEndAfter(lastInserted);
    }
    return newRange;
  }
  return null;
}

export function getCharacterOffsetsInRoot(rootEl, range) {
  if (!rootEl || !range) return null;
  try {
    const preStart = document.createRange();
    preStart.selectNodeContents(rootEl);
    preStart.setEnd(range.startContainer, range.startOffset);
    const startOffset = preStart.toString().length;

    const preEnd = document.createRange();
    preEnd.selectNodeContents(rootEl);
    preEnd.setEnd(range.endContainer, range.endOffset);
    const endOffset = preEnd.toString().length;

    return {
      start: Math.min(startOffset, endOffset),
      end: Math.max(startOffset, endOffset),
    };
  } catch {
    return null;
  }
}

export function createRangeFromCharacterOffsets(rootEl, startOffset, endOffset) {
  if (!rootEl || startOffset >= endOffset) return null;
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
  let pos = 0;
  let startNode = null;
  let startPos = 0;
  let endNode = null;
  let endPos = 0;

  let node = walker.nextNode();
  while (node) {
    const len = node.nodeValue?.length || 0;
    const nextPos = pos + len;
    if (!startNode && startOffset >= pos && startOffset <= nextPos) {
      startNode = node;
      startPos = startOffset - pos;
    }
    if (!endNode && endOffset >= pos && endOffset <= nextPos) {
      endNode = node;
      endPos = endOffset - pos;
      break;
    }
    pos = nextPos;
    node = walker.nextNode();
  }

  if (!startNode || !endNode) return null;
  const range = document.createRange();
  range.setStart(startNode, startPos);
  range.setEnd(endNode, endPos);
  return range;
}

export function applyFormatToHtmlByOffsets(
  storedHtml,
  startOffset,
  endOffset,
  action,
  { multiline = false } = {},
) {
  if (typeof document === 'undefined') {
    return { html: storedHtml, format: { ...DEFAULT_WORD_FORMAT } };
  }
  const container = document.createElement('div');
  container.innerHTML = normalizeRichFieldToHtml(storedHtml, { multiline });
  const range = createRangeFromCharacterOffsets(container, startOffset, endOffset);
  if (!range) {
    return { html: storedHtml, format: { ...DEFAULT_WORD_FORMAT } };
  }
  const nextRange = applyFormatToRange(range, container, action);
  const nextFormat = nextRange
    ? readFormatFromRange(nextRange, container)
    : { ...DEFAULT_WORD_FORMAT };
  const nextHtml = sanitizeInlineRichHtml(container.innerHTML, { multiline });
  return { html: nextHtml, format: nextFormat };
}

function buildReactNodes(domNode, keyPrefix) {
  const result = [];
  domNode.childNodes.forEach((child, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (child.nodeType === 3) {
      result.push(child.nodeValue);
      return;
    }
    if (child.nodeType !== 1) return;

    const tag = child.tagName.toLowerCase();
    if (tag === 'br') {
      result.push(<br key={key} />);
      return;
    }

    const children = buildReactNodes(child, key);
    if (tag === 'span') {
      const sizeAttr = child.getAttribute('data-rn-size') || child.style?.fontSize || '';
      const colorAttr = sanitizeHexColor(child.getAttribute('data-rn-color') || '');
      const bgAttr = sanitizeHexColor(child.getAttribute('data-rn-bg') || '');
      const fontAttr = sanitizeFontId(child.getAttribute('data-rn-font') || '');
      const fontMeta = fontAttr ? resolveCustomFontMeta(fontAttr) : null;
      const em = sizeAttr && /em$/i.test(sizeAttr.trim()) ? clampWordEm(sizeAttr) : 1;

      const style = {};
      if (Math.abs(em - 1) >= 0.02) {
        style.fontSize = `${em}em`;
        style.lineHeight = 1.25;
      }
      if (colorAttr) style.color = colorAttr;
      if (bgAttr) {
        style.backgroundColor = bgAttr;
        style.borderRadius = '2px';
        style.padding = '0 2px';
      }
      if (fontMeta) {
        style.fontFamily = fontMeta.cssFamily;
        if (fontMeta.fontWeight) style.fontWeight = fontMeta.fontWeight;
        if (fontMeta.fontStyle) style.fontStyle = fontMeta.fontStyle;
      }

      if (Object.keys(style).length > 0) {
        result.push(
          <span key={key} style={style}>
            {children}
          </span>,
        );
        return;
      }
      result.push(<React.Fragment key={key}>{children}</React.Fragment>);
      return;
    }

    if (tag === 'strong' || tag === 'b') {
      result.push(
        <strong key={key} className="font-bold">
          {children}
        </strong>,
      );
      return;
    }

    if (tag === 'em' || tag === 'i') {
      result.push(
        <em key={key} className="italic">
          {children}
        </em>,
      );
      return;
    }

    if (tag === 'u') {
      result.push(<u key={key}>{children}</u>);
      return;
    }

    if (tag === 's' || tag === 'strike' || tag === 'del') {
      result.push(<s key={key}>{children}</s>);
      return;
    }

    result.push(<React.Fragment key={key}>{children}</React.Fragment>);
  });
  return result;
}

/**
 * Safely parses inline formatted text into React elements without using dangerouslySetInnerHTML.
 */
export function formatRichTextNode(value) {
  if (typeof value !== 'string') return value;
  if (!value || !value.includes('<') || typeof document === 'undefined') {
    return value;
  }
  const container = document.createElement('div');
  container.innerHTML = value;
  const nodes = buildReactNodes(container, 'rt');
  return nodes.length === 1 ? nodes[0] : nodes;
}
