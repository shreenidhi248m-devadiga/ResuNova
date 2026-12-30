import React from 'react';

export const WORD_SIZE_MIN = 0.65;
export const WORD_SIZE_MAX = 2.2;
export const WORD_SIZE_STEP = 0.15;

export function clampWordEm(value) {
  const num = typeof value === 'string' ? parseFloat(value.replace(/em$/i, '')) : Number(value);
  if (!Number.isFinite(num) || num <= 0) return 1;
  return Number(Math.max(WORD_SIZE_MIN, Math.min(WORD_SIZE_MAX, num)).toFixed(2));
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

    if (tag === 'span') {
      const sizeAttr = child.getAttribute('data-rn-size') || child.style?.fontSize || '';
      if (sizeAttr && /em$/i.test(sizeAttr.trim())) {
        const clamped = clampWordEm(sizeAttr);
        if (Math.abs(clamped - 1) >= 0.02) {
          out += `<span data-rn-size="${clamped}em" style="font-size: ${clamped}em">${inner}</span>`;
          return;
        }
      }
      out += inner;
      return;
    }

    out += inner;
  });
  return out;
}

/**
 * Sanitizes contentEditable HTML so only clean inline word sizes, bold, italic, and <br /> remain.
 * Returns a plain unescaped string whenever no formatting tags are present.
 */
export function sanitizeInlineRichHtml(rawHtml, { multiline = false } = {}) {
  if (typeof document === 'undefined') return stripRichText(rawHtml);
  const root = document.createElement('div');
  root.innerHTML = String(rawHtml || '');
  const cleaned = serializeCleanNodes(root, multiline)
    .replace(/(<br \/>)+$/g, '')
    .trimEnd();

  if (!/<(span|strong|em|br)\b/i.test(cleaned)) {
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
  if (/<(span|strong|em|b|i|br)\b/i.test(str)) {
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
 * balancing any <span>/<strong>/<em> tags that cross line breaks.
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
        const sizeAttr = child.getAttribute('data-rn-size') || child.style?.fontSize || '';
        if (sizeAttr && /em$/i.test(sizeAttr.trim())) {
          const clamped = clampWordEm(sizeAttr);
          if (Math.abs(clamped - 1) >= 0.02) {
            wrapper = {
              open: `<span data-rn-size="${clamped}em" style="font-size: ${clamped}em">`,
              close: '</span>',
            };
          }
        }
      } else if (tag === 'strong' || tag === 'b') {
        wrapper = { open: '<strong>', close: '</strong>' };
      } else if (tag === 'em' || tag === 'i') {
        wrapper = { open: '<em>', close: '</em>' };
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
      if (sizeAttr && /em$/i.test(sizeAttr.trim())) {
        const clamped = clampWordEm(sizeAttr);
        result.push(
          <span key={key} style={{ fontSize: `${clamped}em`, lineHeight: 1.25 }}>
            {children}
          </span>,
        );
        return;
      }
      result.push(<React.Fragment key={key}>{children}</React.Fragment>);
      return;
    }

    if (tag === 'strong' || tag === 'b') {
      result.push(<strong key={key}>{children}</strong>);
      return;
    }

    if (tag === 'em' || tag === 'i') {
      result.push(<em key={key}>{children}</em>);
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
