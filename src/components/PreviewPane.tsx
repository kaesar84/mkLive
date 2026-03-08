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
    <section className="chrome-panel chrome-panel--preview flex min-h-[32rem] flex-col rounded-[2rem]">
      <div className="flex items-center justify-between gap-4 border-b border-white/40 px-5 py-4 sm:px-6 dark:border-border">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Preview</p>
          <h2 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-ink">Vista editorial del documento</h2>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/62 px-3 py-1.5 text-xs font-semibold text-muted backdrop-blur-xl shadow-[0_14px_28px_-24px_rgba(78,112,221,0.14)] dark:border-border dark:bg-surface">
          <span
            className={`h-2 w-2 rounded-full ${isUpdating ? 'animate-pulse bg-amber-400' : 'bg-emerald-400'}`}
            aria-hidden="true"
          />
          {isUpdating ? 'Actualizando…' : 'Sincronizado'}
        </div>
      </div>
      <div className="flex-1 overflow-hidden p-3 sm:p-4">
        <div className="preview-scroll preview-stage h-[52vh] min-h-[26rem] overflow-y-auto rounded-[1.7rem] border border-white/50 shadow-paper sm:h-[62vh] dark:border-border dark:shadow-[0_28px_58px_-42px_rgba(1,4,9,0.82)]">
          {isEmpty ? (
            <div className="flex h-full min-h-[20rem] flex-col items-center justify-center px-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Sin contenido</p>
              <h3 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-paper-ink">
                La vista previa aparecerá aquí
              </h3>
              <p className="mt-3 max-w-md text-base leading-7 text-muted">
                Escribe en el editor, importa un archivo Markdown o carga un ejemplo para revisar la maquetación final.
              </p>
              <button
                type="button"
                onClick={onLoadSample}
                className="mt-6 rounded-full border border-white/50 bg-white/70 px-4 py-3 text-sm font-semibold text-ink shadow-panel backdrop-blur-xl transition duration-200 hover:-translate-y-px hover:border-accent/34 hover:bg-white/90 hover:text-accent hover:shadow-[0_22px_40px_-28px_rgba(78,112,221,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 dark:border-border dark:bg-surface dark:hover:border-accent/40 dark:hover:bg-surface-strong dark:hover:text-accent"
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
                variant="preview"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
