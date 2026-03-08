import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/newsreader/latin-400.css';
import '@fontsource/newsreader/latin-600.css';
import '@fontsource/newsreader/latin-700.css';
import { useDeferredValue, useEffect, useRef, useState } from 'react';

import { AppHeader } from './components/AppHeader';
import { DocumentSheet } from './components/DocumentSheet';
import { EditorPane } from './components/EditorPane';
import { PreviewPane } from './components/PreviewPane';
import { ToastViewport } from './components/ToastViewport';
import {
  DEFAULT_DOCUMENT_TITLE,
  DEFAULT_MARKDOWN,
  FALLBACK_EXPORT_TITLE,
  LEGACY_PLACEHOLDER_TITLES,
  STORAGE_KEYS,
} from './lib/constants';
import { buildFilename, downloadTextFile } from './lib/download';
import { getDocumentTitleFromFile, isMarkdownFile } from './lib/files';
import {
  countCharacters,
  countWords,
  extractDocumentTitle,
  estimateReadingMinutes,
  resolveDocumentTitle,
} from './lib/format';
import { usePersistentState } from './hooks/usePersistentState';
import { useTheme } from './hooks/useTheme';
import { useToasts } from './hooks/useToasts';
import type { MobileView } from './types';

function App() {
  const [documentTitle, setDocumentTitle] = usePersistentState(
    STORAGE_KEYS.title,
    DEFAULT_DOCUMENT_TITLE,
  );
  const [markdown, setMarkdown] = usePersistentState(STORAGE_KEYS.markdown, DEFAULT_MARKDOWN);
  const [activeMobileView, setActiveMobileView] = useState<MobileView>('editor');
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(new Date());
  const [isExportingDocx, setIsExportingDocx] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isDragActive, setIsDragActive] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { toasts, showToast, removeToast } = useToasts();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dragDepthRef = useRef(0);
  const deferredMarkdown = useDeferredValue(markdown);
  const normalizedDocumentTitle = LEGACY_PLACEHOLDER_TITLES.includes(
    documentTitle.trim() as (typeof LEGACY_PLACEHOLDER_TITLES)[number],
  )
    ? ''
    : documentTitle;

  useEffect(() => {
    setLastSavedAt(new Date());
  }, [documentTitle, markdown]);

  useEffect(() => {
    if (documentTitle !== normalizedDocumentTitle) {
      setDocumentTitle(normalizedDocumentTitle);
    }
  }, [documentTitle, normalizedDocumentTitle, setDocumentTitle]);

  const wordCount = countWords(markdown);
  const characterCount = countCharacters(markdown);
  const readingMinutes = estimateReadingMinutes(wordCount);
  const resolvedTitle = resolveDocumentTitle(markdown, normalizedDocumentTitle, FALLBACK_EXPORT_TITLE);
  const deferredWordCount = countWords(deferredMarkdown);
  const deferredCharacterCount = countCharacters(deferredMarkdown);
  const deferredReadingMinutes = estimateReadingMinutes(deferredWordCount);
  const deferredDisplayTitle = extractDocumentTitle(deferredMarkdown) || normalizedDocumentTitle.trim();

  useEffect(() => {
    document.title = `${resolvedTitle} · mkLive`;
  }, [resolvedTitle]);

  const loadSampleDocument = () => {
    setDocumentTitle('');
    setMarkdown(DEFAULT_MARKDOWN);
    showToast({
      title: 'Contenido de muestra cargado',
      description: 'Puedes editarlo, importarlo o sustituirlo por un archivo propio.',
      tone: 'info',
    });
  };

  const resetDocument = () => {
    const shouldReset = window.confirm(
      'Se limpiará el documento actual y se mantendrá la app lista para escribir desde cero. ¿Quieres continuar?',
    );

    if (!shouldReset) {
      return;
    }

    setDocumentTitle('');
    setMarkdown('');
    showToast({
      title: 'Documento limpio',
      description: 'El editor está listo para empezar un nuevo contenido.',
      tone: 'success',
    });
  };

  const createNewDocument = () => {
    const shouldCreate = window.confirm(
      'Se abrirá un documento nuevo en blanco. El contenido anterior dejará de ser el activo en pantalla.',
    );

    if (!shouldCreate) {
      return;
    }

    setDocumentTitle('');
    setMarkdown('');
    setActiveMobileView('editor');
    showToast({
      title: 'Documento nuevo creado',
      description: 'Empieza a escribir o importa un archivo Markdown.',
      tone: 'success',
    });
  };

  const handleImport = async (file: File) => {
    if (!isMarkdownFile(file)) {
      showToast({
        title: 'Archivo no compatible',
        description: 'Importa un `.md`, `.markdown` o un archivo de texto plano.',
        tone: 'error',
      });
      return;
    }

    try {
      const importedMarkdown = await file.text();
      const baseName = getDocumentTitleFromFile(file);
      setDocumentTitle(baseName || '');
      setMarkdown(importedMarkdown);
      setActiveMobileView('editor');
      showToast({
        title: 'Archivo importado',
        description: `${file.name} se ha cargado en el editor.`,
        tone: 'success',
      });
    } catch {
      showToast({
        title: 'No se pudo importar el archivo',
        description: 'Comprueba que el archivo sea accesible y vuelve a intentarlo.',
        tone: 'error',
      });
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    await handleImport(file);
    event.target.value = '';
  };

  const hasDraggedFiles = (event: React.DragEvent<HTMLElement>) =>
    Array.from(event.dataTransfer.types).includes('Files');

  const handleDragEnter = (event: React.DragEvent<HTMLElement>) => {
    if (!hasDraggedFiles(event)) {
      return;
    }

    event.preventDefault();
    dragDepthRef.current += 1;
    setIsDragActive(true);
  };

  const handleDragOver = (event: React.DragEvent<HTMLElement>) => {
    if (!hasDraggedFiles(event)) {
      return;
    }

    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  };

  const handleDragLeave = (event: React.DragEvent<HTMLElement>) => {
    if (!hasDraggedFiles(event)) {
      return;
    }

    event.preventDefault();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);

    if (dragDepthRef.current === 0) {
      setIsDragActive(false);
    }
  };

  const handleDrop = async (event: React.DragEvent<HTMLElement>) => {
    if (!hasDraggedFiles(event)) {
      return;
    }

    event.preventDefault();
    dragDepthRef.current = 0;
    setIsDragActive(false);
    const file = event.dataTransfer.files?.[0];

    if (!file) {
      return;
    }

    await handleImport(file);
  };

  const handleDownloadMarkdown = () => {
    downloadTextFile(markdown, buildFilename(resolvedTitle, 'md'), 'text/markdown;charset=utf-8');
    showToast({
      title: 'Markdown descargado',
      description: 'El archivo .md se ha generado con el contenido actual.',
      tone: 'success',
    });
  };

  const handleExportPdf = () => {
    if (!markdown.trim()) {
      showToast({
        title: 'No hay contenido para exportar',
        description: 'Escribe algo o importa un archivo antes de generar el PDF.',
        tone: 'error',
      });
      return;
    }

    void (async () => {
      try {
        setIsExportingPdf(true);
        const [{ renderToStaticMarkup }, { exportPreviewAsPdf }] = await Promise.all([
          import('react-dom/server.browser'),
          import('./lib/exportPdf'),
        ]);
        const html = renderToStaticMarkup(
          <DocumentSheet
            title={resolvedTitle}
            markdown={markdown}
            wordCount={wordCount}
            characterCount={characterCount}
            readingMinutes={readingMinutes}
          />,
        );

        await exportPreviewAsPdf({
          title: resolvedTitle,
          html,
        });

        showToast({
          title: 'Diálogo de impresión abierto',
          description: 'Usa “Guardar como PDF” en el diálogo nativo del navegador.',
          tone: 'info',
        });
      } catch (error) {
        showToast({
          title: 'No se pudo preparar el PDF',
          description:
            error instanceof Error
              ? error.message
              : 'El navegador no pudo abrir el diálogo de impresión.',
          tone: 'error',
        });
      } finally {
        setIsExportingPdf(false);
      }
    })();
  };

  const handleExportDocx = async () => {
    if (!markdown.trim()) {
      showToast({
        title: 'No hay contenido para exportar',
        description: 'Escribe algo o importa un archivo antes de generar el .docx.',
        tone: 'error',
      });
      return;
    }

    try {
      setIsExportingDocx(true);
      const { exportMarkdownAsDocx } = await import('./lib/exportDocx');
      await exportMarkdownAsDocx({
        markdown,
        title: resolvedTitle,
      });

      showToast({
        title: 'Archivo Word generado',
        description: 'La estructura del documento se ha exportado a .docx.',
        tone: 'success',
      });
    } catch {
      showToast({
        title: 'No se pudo generar el .docx',
        description: 'Revisa el contenido del documento e inténtalo de nuevo.',
        tone: 'error',
      });
    } finally {
      setIsExportingDocx(false);
    }
  };

  return (
    <div className="app-shell min-h-screen bg-canvas text-ink">
      <input
        ref={fileInputRef}
        type="file"
        accept=".md,text/markdown,text/plain"
        className="sr-only"
        onChange={handleFileChange}
      />

      <AppHeader
        theme={theme}
        onThemeToggle={toggleTheme}
        activeView={activeMobileView}
        onViewChange={setActiveMobileView}
        wordCount={wordCount}
        readingMinutes={readingMinutes}
        characterCount={characterCount}
        lastSavedAt={lastSavedAt}
        onNewDocument={createNewDocument}
        onResetDocument={resetDocument}
        onImportClick={() => fileInputRef.current?.click()}
        onDownloadMarkdown={handleDownloadMarkdown}
        onExportDocx={handleExportDocx}
        onExportPdf={handleExportPdf}
        isExportingDocx={isExportingDocx}
        isExportingPdf={isExportingPdf}
      />

      <main className="mx-auto max-w-[1680px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] xl:gap-8">
          <div className={`${activeMobileView === 'editor' ? 'block' : 'hidden'} lg:block`}>
            <EditorPane
              markdown={markdown}
              onChange={setMarkdown}
              onImportClick={() => fileInputRef.current?.click()}
              isDragActive={isDragActive}
              onDragEnter={handleDragEnter}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            />
          </div>

          <div className={`${activeMobileView === 'preview' ? 'block' : 'hidden'} lg:block`}>
            <PreviewPane
              title={deferredDisplayTitle}
              markdown={deferredMarkdown}
              wordCount={deferredWordCount}
              characterCount={deferredCharacterCount}
              readingMinutes={deferredReadingMinutes}
              isUpdating={deferredMarkdown !== markdown}
              onLoadSample={loadSampleDocument}
            />
          </div>
        </div>
      </main>

      <ToastViewport toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}

export default App;
