/**
 * Collects all same-origin CSS rules from active stylesheets while stripping
 * external font/image URLs so SVG foreignObject rendering never taints the canvas.
 */
function collectSafeCssText() {
  const chunks = [];
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      const rules = sheet.cssRules;
      if (!rules) continue;
      for (const rule of Array.from(rules)) {
        const text = rule.cssText;
        if (!text) continue;
        // Skip external @import or @font-face rules with remote http(s) URLs
        if (/^@import/i.test(text)) continue;
        if (/^@font-face/i.test(text) && /url\(\s*['"]?https?:/i.test(text)) continue;
        chunks.push(text);
      }
    } catch {
      // Cross-origin stylesheet (e.g., Google Fonts) — skip safely
    }
  }
  return chunks.join('\n');
}

function dataUrlToUint8Array(dataUrl) {
  const base64 = dataUrl.split(',')[1] || '';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Builds a valid single-page A4 PDF (v1.4) embedding a high-DPI JPEG image stream.
 */
function buildPdfFromJpeg(jpegBytes, pixelWidth, pixelHeight) {
  const encoder = new TextEncoder();

  // A4 dimensions in PDF points (72 dpi): 210mm x 297mm
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const scale = Math.min(pageWidth / pixelWidth, pageHeight / pixelHeight);
  const drawW = +(pixelWidth * scale).toFixed(2);
  const drawH = +(pixelHeight * scale).toFixed(2);
  const offsetX = +((pageWidth - drawW) / 2).toFixed(2);
  const offsetY = +(pageHeight - drawH).toFixed(2);

  const contentStream = `q\n${drawW} 0 0 ${drawH} ${offsetX} ${offsetY} cm\n/Im0 Do\nQ\n`;
  const contentBytes = encoder.encode(contentStream);

  const parts = [];
  const offsets = [0]; // index 0 unused; 1..5 hold byte offsets
  let byteLength = 0;

  const pushBytes = (uint8) => {
    parts.push(uint8);
    byteLength += uint8.length;
  };

  const pushText = (str) => {
    pushBytes(encoder.encode(str));
  };

  pushText('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  // 1: Catalog
  offsets[1] = byteLength;
  pushText('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // 2: Pages
  offsets[2] = byteLength;
  pushText('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  // 3: Page
  offsets[3] = byteLength;
  pushText(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`,
  );

  // 4: Image XObject (JPEG /DCTDecode)
  offsets[4] = byteLength;
  pushText(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pixelWidth} /Height ${pixelHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`,
  );
  pushBytes(jpegBytes);
  pushText('\nendstream\nendobj\n');

  // 5: Page Content Stream
  offsets[5] = byteLength;
  pushText(`5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
  pushBytes(contentBytes);
  pushText('endstream\nendobj\n');

  // Cross-reference table
  const xrefStart = byteLength;
  pushText('xref\n0 6\n');
  pushText('0000000000 65535 f \n');
  for (let i = 1; i <= 5; i += 1) {
    pushText(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  pushText(
    `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`,
  );

  return new Blob(parts, { type: 'application/pdf' });
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Captures the rendered resume DOM node as a crisp 2x PDF document and triggers download.
 */
export async function exportResumeElementToPdf(element, rawTitle = 'Resume') {
  if (!element) {
    throw new Error('Resume preview element is not ready.');
  }

  const rect = element.getBoundingClientRect();
  const width = Math.max(Math.round(rect.width), 794);
  const a4Height = Math.round(width * (297 / 210));
  const renderedHeight = Math.round(rect.height * (width / Math.max(rect.width, 1)));
  const height = Math.max(a4Height, renderedHeight);
  const scale = 2;

  const clone = element.cloneNode(true);
  clone.style.width = `${width}px`;
  clone.style.minHeight = `${a4Height}px`;
  clone.style.height = `${height}px`;
  clone.style.margin = '0';
  clone.style.boxShadow = 'none';
  clone.style.borderRadius = '0';

  const wrapper = document.createElement('div');
  wrapper.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
  wrapper.style.width = `${width}px`;
  wrapper.style.height = `${height}px`;
  wrapper.style.backgroundColor = '#ffffff';
  wrapper.style.fontFamily =
    '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  wrapper.appendChild(clone);

  const serializer = new XMLSerializer();
  const serializedHtml = serializer.serializeToString(wrapper);
  const safeCss = collectSafeCssText().replace(/<\/style/gi, '<\\/style');

  const svgMarkup = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width * scale}" height="${height * scale}" viewBox="0 0 ${width} ${height}">
      <style><![CDATA[
        * { box-sizing: border-box; }
        ${safeCss}
      ]]></style>
      <foreignObject x="0" y="0" width="${width}" height="${height}">
        ${serializedHtml}
      </foreignObject>
    </svg>
  `.trim();

  const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;

  const image = await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not render resume document image.'));
    img.src = svgDataUrl;
  });

  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is unavailable.');
  }

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

  const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.96);
  const jpegBytes = dataUrlToUint8Array(jpegDataUrl);
  const pdfBlob = buildPdfFromJpeg(jpegBytes, canvas.width, canvas.height);

  const cleanName =
    String(rawTitle || 'Resume')
      .trim()
      .replace(/[<>:"/\\|?*]+/g, '')
      .replace(/\s+/g, '_') || 'Resume';

  triggerBlobDownload(pdfBlob, `${cleanName}.pdf`);
}
