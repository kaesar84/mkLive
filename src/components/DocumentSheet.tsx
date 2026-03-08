import { MarkdownDocument } from './MarkdownDocument';

interface DocumentSheetProps {
  title: string;
  markdown: string;
  wordCount: number;
  characterCount: number;
  readingMinutes: number;
  variant?: 'preview' | 'export';
}

export function DocumentSheet({
  title,
  markdown,
  wordCount,
  characterCount,
  readingMinutes,
  variant = 'export',
}: DocumentSheetProps) {
  const resolvedTitle = title.trim();
  const showHeader = variant === 'export';

  return (
    <section className={`document-sheet ${variant === 'preview' ? 'document-sheet--preview' : ''}`}>
      {showHeader ? (
        <header className="document-sheet__header">
          <div className="document-sheet__eyebrow">Live document</div>
          {resolvedTitle ? <h3 className="document-sheet__title">{resolvedTitle}</h3> : null}
          <div className="document-sheet__meta" aria-label="Resumen del documento">
            <span className="document-sheet__meta-item">{wordCount} palabras</span>
            <span className="document-sheet__meta-item">{characterCount} caracteres</span>
            <span className="document-sheet__meta-item">Lectura aprox. {readingMinutes} min</span>
          </div>
        </header>
      ) : null}

      <MarkdownDocument markdown={markdown} className="document-sheet__body" />
    </section>
  );
}
