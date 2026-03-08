import { DocumentSheet } from './DocumentSheet';

interface PreviewPaneProps {
  title: string;
  markdown: string;
  wordCount: number;
  characterCount: number;
  readingMinutes: number;
  isUpdating: boolean;
  onLoadSample: () => void;
}

export function PreviewPane({
  title,
  markdown,
  wordCount,
  characterCount,
  readingMinutes,
  isUpdating,
  onLoadSample,
}: PreviewPaneProps) {
  const isEmpty = markdown.trim().length === 0;

  return (
    <section className="flex min-h-[32rem] flex-col rounded-[2rem] border border-border/70 bg-surface/85 shadow-panel backdrop-blur">
      <div className="flex items-center justify-between gap-4 border-b border-border/70 px-5 py-4 sm:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Preview</p>
          <h2 className="mt-1 text-lg font-semibold text-ink">Documento renderizado en tiempo real</h2>
        </div>
        <div className="rounded-full border border-border/80 bg-surface px-3 py-1 text-xs font-semibold text-muted">
          {isUpdating ? 'Actualizando…' : 'Sincronizado'}
        </div>
      </div>
      <div className="flex-1 overflow-hidden p-3 sm:p-4">
        <div className="preview-scroll preview-stage h-[52vh] min-h-[26rem] overflow-y-auto rounded-[1.5rem] border border-border/70 shadow-paper sm:h-[62vh]">
          {isEmpty ? (
            <div className="flex h-full min-h-[20rem] flex-col items-center justify-center px-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Sin contenido</p>
              <h3 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-paper-ink">
                La vista previa aparecerá aquí
              </h3>
              <p className="mt-3 max-w-md text-base leading-7 text-muted">
                Escribe en el editor, importa un archivo Markdown o carga un ejemplo para revisar la maquetación.
              </p>
              <button
                type="button"
                onClick={onLoadSample}
                className="mt-6 rounded-2xl border border-border/80 bg-surface px-4 py-3 text-sm font-semibold text-ink transition hover:border-border-strong hover:bg-surface-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                Cargar contenido de muestra
              </button>
            </div>
          ) : (
            <div className="px-4 py-5 sm:px-6 sm:py-7">
              <DocumentSheet
                title={title}
                markdown={markdown}
                wordCount={wordCount}
                characterCount={characterCount}
                readingMinutes={readingMinutes}
              />
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 px-5 py-4 text-sm text-muted sm:px-6">
        <p>La misma composición base se reutiliza al preparar la exportación para compartir.</p>
        <span className="rounded-full border border-border/80 bg-surface px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-muted">
          PREVIEW ORIENTADA A IMPRESIÓN
        </span>
      </div>
    </section>
  );
}
