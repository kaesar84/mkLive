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
      className={`chrome-panel chrome-panel--editor editor-dropzone relative flex min-h-[32rem] flex-col rounded-[2rem] ${isDragActive ? 'border-accent/55 ring-4 ring-accent/10' : ''}`}
      onDragEnter={onDragEnter}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      {isDragActive ? (
        <div className="pointer-events-none absolute inset-3 z-10 flex items-center justify-center rounded-[1.6rem] border-2 border-dashed border-accent/35 bg-white/45 backdrop-blur-md dark:bg-canvas/78">
          <div className="rounded-[1.4rem] border border-accent/15 bg-white/80 px-6 py-5 text-center shadow-glow dark:border-border dark:bg-surface">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">Importación rápida</p>
            <p className="mt-2 text-lg font-semibold text-ink">Suelta tu archivo Markdown aquí</p>
            <p className="mt-2 text-sm leading-6 text-muted">Acepta archivos `.md`, `.markdown` y texto plano.</p>
          </div>
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-4 border-b border-white/40 px-5 py-4 sm:px-6 dark:border-border">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Editor</p>
          <h2 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-ink">Escritura limpia, sin distracciones</h2>
        </div>
        <button
          type="button"
          onClick={onImportClick}
          className="hidden rounded-full border border-white/50 bg-white/62 px-4 py-2 text-sm font-semibold text-ink shadow-panel backdrop-blur-xl transition duration-200 hover:-translate-y-px hover:border-accent/34 hover:bg-white/88 hover:text-accent hover:shadow-[0_22px_40px_-28px_rgba(78,112,221,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 dark:border-border dark:bg-surface dark:hover:border-accent/40 dark:hover:bg-surface-strong dark:hover:text-accent sm:inline-flex"
        >
          Importar archivo
        </button>
      </div>
      <div className="flex-1 p-3 sm:p-4">
        <label className="sr-only" htmlFor="markdown-editor">
          Editor Markdown
        </label>
        <div className="editor-well h-full rounded-[1.7rem] border border-white/50 bg-white/72 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.72)] dark:border-border dark:bg-canvas/80 dark:shadow-[inset_0_1px_0_rgba(230,237,243,0.03)]">
          <textarea
            id="markdown-editor"
            value={markdown}
            onChange={(event) => onChange(event.target.value)}
            className="markdown-editor editor-textarea h-[52vh] min-h-[26rem] w-full resize-none rounded-[1.45rem] border-0 bg-transparent px-4 py-4 font-mono text-[15px] leading-7 text-paper-ink outline-none transition sm:h-[62vh] sm:px-5 sm:py-5"
            placeholder="Empieza a escribir tu documento en Markdown…"
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/40 px-5 py-3 text-[12px] tracking-[0.08em] text-muted dark:border-border sm:px-6">
        <p className="uppercase">Autosave local · GFM · Drag & drop</p>
        <p className="sm:hidden">Importa desde el botón superior o arrastra un archivo.</p>
      </div>
    </section>
  );
}
