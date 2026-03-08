interface EditorPaneProps {
  markdown: string;
  onChange: (value: string) => void;
  onImportClick: () => void;
  isDragActive: boolean;
  onDragEnter: (event: React.DragEvent<HTMLElement>) => void;
  onDragOver: (event: React.DragEvent<HTMLElement>) => void;
  onDragLeave: (event: React.DragEvent<HTMLElement>) => void;
  onDrop: (event: React.DragEvent<HTMLElement>) => void;
}

export function EditorPane({
  markdown,
  onChange,
  onImportClick,
  isDragActive,
  onDragEnter,
  onDragOver,
  onDragLeave,
  onDrop,
}: EditorPaneProps) {
  return (
    <section
      className={`editor-dropzone relative flex min-h-[32rem] flex-col rounded-[2rem] border bg-surface/85 shadow-panel backdrop-blur transition ${isDragActive ? 'border-accent/60 ring-4 ring-accent/10' : 'border-border/70'}`}
      onDragEnter={onDragEnter}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      {isDragActive ? (
        <div className="pointer-events-none absolute inset-3 z-10 flex items-center justify-center rounded-[1.6rem] border-2 border-dashed border-accent/45 bg-accent/8 backdrop-blur-sm">
          <div className="rounded-[1.4rem] border border-accent/20 bg-surface/90 px-6 py-5 text-center shadow-glow">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">Importación rápida</p>
            <p className="mt-2 text-lg font-semibold text-ink">Suelta tu archivo Markdown aquí</p>
            <p className="mt-2 text-sm leading-6 text-muted">Acepta archivos `.md`, `.markdown` y texto plano.</p>
          </div>
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-4 border-b border-border/70 px-5 py-4 sm:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Editor</p>
          <h2 className="mt-1 text-lg font-semibold text-ink">Markdown listo para trabajar</h2>
        </div>
        <p className="hidden text-sm text-muted sm:block">Pega, escribe o importa tu archivo.</p>
      </div>
      <div className="flex-1 p-3 sm:p-4">
        <label className="sr-only" htmlFor="markdown-editor">
          Editor Markdown
        </label>
        <textarea
          id="markdown-editor"
          value={markdown}
          onChange={(event) => onChange(event.target.value)}
          className="markdown-editor h-[52vh] min-h-[26rem] w-full resize-none rounded-[1.5rem] border border-border/60 bg-paper/90 px-4 py-4 font-mono text-[15px] leading-7 text-paper-ink shadow-inner outline-none transition focus:border-accent/40 focus:ring-4 focus:ring-accent/10 sm:h-[62vh] sm:px-5 sm:py-5"
          placeholder="Empieza a escribir tu documento en Markdown…"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-border/70 bg-surface px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-muted">
            AUTOSAVE ACTIVO
          </span>
          <span className="rounded-full border border-border/70 bg-surface px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-muted">
            GFM
          </span>
          <span className="rounded-full border border-border/70 bg-surface px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-muted">
            SALTOS DE LÍNEA PRESERVADOS
          </span>
        </div>
        <button
          type="button"
          onClick={onImportClick}
          className="rounded-2xl border border-border/80 bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-border-strong hover:bg-surface-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
        >
          Importar o arrastrar archivo
        </button>
      </div>
    </section>
  );
}
