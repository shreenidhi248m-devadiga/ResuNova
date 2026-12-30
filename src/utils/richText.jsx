import React from 'react';
import { CUSTOM_FONT_OPTIONS, resolveCustomFontMeta } from '../data/fonts';

export const WORD_SIZE_MIN = 0.65;
export const WORD_SIZE_MAX = 2.4;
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
  { pt: 24, em: 2.08 },
];

export const WORD_COLOR_SWATCHES = [
  '#080D2B', '#334155', '#64748B', '#FFFFFF',
  '#268BFF', '#0284C7', '#743BFF', '#EC4899',
  '#059669', '#0D9488', '#D97706', '#EA580C',
  '#E11D48', '#B91C1C', '#4F46E5', '#0F172A',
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
  if (Math.abs(nearest.em - clamped) < 0.04) return nearest.pt;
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
  const fontAttr = sanitizeFontId(el.getAttribute('data-rn-font') || '');

  const em = sizeAttr && /em$/i.test(sizeAttr.trim()) ? clampWordEm(sizeAttr) : 1;
  const hasSize = Math.abs(em - 1) >= 0.02;
  const cleanColor = sanitizeHexColor(colorAttr);
  const fontMeta = fontAttr ? resolveCustomFontMeta(fontAttr) : null;

  if (!hasSize && !cleanColor && !fontMeta) {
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
 * Sanitizes contentEditable HTML so only safe word sizes, colors, fonts, B/I/U/S, and <br /> remain.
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
      const fontAttr = sanitizeFontId(child.getAttribute('data-rn-font') || '');
      const fontMeta = fontAttr ? resolveCustomFontMeta(fontAttr) : null;
      const em = sizeAttr && /em$/i.test(sizeAttr.trim()) ? clampWordEm(sizeAttr) : 1;

      const style = {};
      if (Math.abs(em - 1) >= 0.02) {
        style.fontSize = `${em}em`;
        style.lineHeight = 1.25;
      }
      if (colorAttr) style.color = colorAttr;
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
      result.push(<strong key={key} className="font-bold">{children}</strong>);
      return;
    }

    if (tag === 'em' || tag === 'i') {
      result.push(<em key={key} className="italic">{children}</em>);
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
