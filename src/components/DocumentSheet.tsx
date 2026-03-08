import { DEFAULT_DOCUMENT_TITLE } from '../lib/constants';
import { MarkdownDocument } from './MarkdownDocument';

interface DocumentSheetProps {
  title: string;
  markdown: string;
  wordCount: number;
  characterCount: number;
  readingMinutes: number;
}

export function DocumentSheet({
  title,
  markdown,
  wordCount,
  characterCount,
  readingMinutes,
}: DocumentSheetProps) {
  const resolvedTitle = title.trim() || DEFAULT_DOCUMENT_TITLE;

  return (
    <section className="document-sheet">
      <header className="document-sheet__header">
        <div className="document-sheet__eyebrow">Documento Markdown</div>
        <h3 className="document-sheet__title">{resolvedTitle}</h3>
        <div className="document-sheet__meta" aria-label="Resumen del documento">
          <span className="document-sheet__meta-item">{wordCount} palabras</span>
          <span className="document-sheet__meta-item">{characterCount} caracteres</span>
          <span className="document-sheet__meta-item">Lectura aprox. {readingMinutes} min</span>
        </div>
      </header>

      <MarkdownDocument markdown={markdown} className="document-sheet__body" />
    </section>
  );
}
