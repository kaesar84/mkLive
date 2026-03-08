const PRINT_STYLES = `
  :root {
    color-scheme: light;
    --page-bg: #f8fafc;
    --paper: #ffffff;
    --ink: #0f172a;
    --paper-ink: #162034;
    --muted: #475569;
    --border: #dbe3ef;
    --accent: #1d4ed8;
    --accent-soft: #eff6ff;
    --code-bg: #f3f6fb;
    --quote: #e8eefb;
  }

  * {
    box-sizing: border-box;
  }

  html, body {
    margin: 0;
    padding: 0;
    background: var(--page-bg);
    color: var(--ink);
    font-family: "Georgia", "Times New Roman", serif;
  }

  body {
    padding: 20mm 0;
  }

  .print-canvas {
    width: min(210mm, calc(100vw - 24px));
    margin: 0 auto;
  }

  .document-sheet {
    background: var(--paper);
    border: 1px solid var(--border);
    border-radius: 20px;
    box-shadow: 0 30px 80px -40px rgba(15, 23, 42, 0.32);
    overflow: hidden;
  }

  .document-sheet__header {
    border-bottom: 1px solid var(--border);
    padding: 18mm 18mm 10mm;
    background:
      linear-gradient(135deg, rgba(29, 78, 216, 0.08), transparent 38%),
      linear-gradient(180deg, #f8fbff, #ffffff);
  }

  .document-sheet__eyebrow {
    font-family: "Helvetica Neue", "Segoe UI", sans-serif;
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .document-sheet__title {
    margin: 12px 0 0;
    font-size: 28px;
    line-height: 1.1;
    font-weight: 700;
    color: var(--paper-ink);
  }

  .document-sheet__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 14px;
  }

  .document-sheet__meta-item {
    display: inline-flex;
    align-items: center;
    min-height: 28px;
    padding: 0 12px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.78);
    color: var(--muted);
    font-family: "Helvetica Neue", "Segoe UI", sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  article {
    padding: 14mm 18mm 18mm;
    font-size: 12pt;
    line-height: 1.75;
    color: var(--paper-ink);
  }

  article > *:first-child {
    margin-top: 0;
  }

  h1, h2, h3, h4, h5, h6 {
    page-break-after: avoid;
    color: var(--ink);
    line-height: 1.15;
    font-family: "Georgia", "Times New Roman", serif;
  }

  h1 { font-size: 2rem; margin: 0 0 1rem; }
  h2 { font-size: 1.55rem; margin: 2.2rem 0 0.9rem; }
  h3 { font-size: 1.2rem; margin: 1.7rem 0 0.75rem; }
  p, ul, ol, blockquote, pre, table {
    margin: 0 0 1rem;
    page-break-inside: avoid;
  }

  ul, ol {
    padding-left: 1.35rem;
  }

  li + li {
    margin-top: 0.35rem;
  }

  hr {
    border: 0;
    border-top: 1px solid var(--border);
    margin: 1.5rem 0;
  }

  blockquote {
    margin-left: 0;
    padding: 0.15rem 0 0.15rem 1rem;
    border-left: 3px solid var(--accent);
    background: linear-gradient(90deg, rgba(29, 78, 216, 0.06), transparent);
  }

  a {
    color: var(--accent);
    text-decoration: none;
  }

  code {
    font-family: "SFMono-Regular", "Menlo", monospace;
    font-size: 0.9em;
    background: var(--accent-soft);
    border-radius: 0.4rem;
    padding: 0.15rem 0.35rem;
  }

  pre {
    background: var(--code-bg);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 0.9rem 1rem;
    overflow: hidden;
  }

  pre code {
    background: transparent;
    padding: 0;
    display: block;
    white-space: pre-wrap;
    word-break: break-word;
  }

  .inline-code {
    display: inline;
  }

  .code-block {
    margin: 1.1rem 0 1.35rem;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: 16px;
    background: var(--code-bg);
    page-break-inside: avoid;
  }

  .code-block__header {
    display: flex;
    align-items: center;
    min-height: 34px;
    padding: 10px 14px 0;
  }

  .code-block__badge {
    display: inline-flex;
    align-items: center;
    min-height: 24px;
    padding: 0 10px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.76);
    color: var(--muted);
    font-family: "Helvetica Neue", "Segoe UI", sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }

  .code-block__pre {
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
  }

  .code-block__code {
    padding: 8px 16px 16px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.95rem;
  }

  th, td {
    border: 1px solid var(--border);
    padding: 0.7rem 0.8rem;
    text-align: left;
    vertical-align: top;
  }

  th {
    background: #f8fbff;
    font-family: "Helvetica Neue", "Segoe UI", sans-serif;
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--muted);
  }

  img {
    max-width: 100%;
    border-radius: 14px;
  }

  input[type="checkbox"] {
    transform: translateY(1px);
    margin-right: 0.45rem;
  }

  @page {
    size: A4;
    margin: 14mm;
  }

  @media print {
    body {
      padding: 0;
      background: #fff;
    }

    .print-canvas {
      width: auto;
    }

    .document-sheet {
      border: 0;
      border-radius: 0;
      box-shadow: none;
    }

    .document-sheet__header {
      padding-top: 0;
    }
  }
`;

interface ExportPdfOptions {
  title: string;
  html: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function exportPreviewAsPdf({ title, html }: ExportPdfOptions): Promise<void> {
  const safeTitle = title.trim() || 'Documento Markdown';
  const safeHtmlTitle = escapeHtml(safeTitle);
  const frame = document.createElement('iframe');
  frame.setAttribute('aria-hidden', 'true');
  frame.tabIndex = -1;
  frame.style.position = 'fixed';
  frame.style.right = '0';
  frame.style.bottom = '0';
  frame.style.width = '0';
  frame.style.height = '0';
  frame.style.opacity = '0';
  frame.style.pointerEvents = 'none';
  frame.style.border = '0';

  const documentMarkup = `<!doctype html>
    <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${safeHtmlTitle}</title>
        <style>${PRINT_STYLES}</style>
      </head>
      <body>
        <main class="print-canvas" aria-label="${safeHtmlTitle}">
          ${html}
        </main>
      </body>
    </html>`;

  return new Promise((resolve, reject) => {
    let isSettled = false;
    const cleanupTimeoutId = window.setTimeout(() => {
      frame.remove();
    }, 60_000);

    const cleanup = () => {
      window.clearTimeout(cleanupTimeoutId);
      frame.onload = null;
      frame.remove();
    };

    const settle = (callback: () => void) => {
      if (isSettled) {
        return;
      }

      isSettled = true;
      callback();
    };

    frame.onload = () => {
      const printWindow = frame.contentWindow;

      if (!printWindow) {
        settle(() => {
          cleanup();
          reject(new Error('No se pudo preparar el documento de impresión.'));
        });
        return;
      }

      const finalize = () => {
        settle(() => {
          cleanup();
          resolve();
        });
      };

      printWindow.onafterprint = finalize;

      window.setTimeout(() => {
        try {
          printWindow.focus();
          printWindow.print();
          window.setTimeout(finalize, 1200);
        } catch {
          settle(() => {
            cleanup();
            reject(new Error('No se pudo abrir el diálogo de impresión del navegador.'));
          });
        }
      }, 80);
    };

    document.body.append(frame);
    frame.srcdoc = documentMarkup;
  });
}
