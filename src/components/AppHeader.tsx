import {
  Download,
  FileInput,
  FilePlus2,
  FileText,
  Printer,
  RotateCcw,
  Upload,
} from 'lucide-react';

import { formatClock } from '../lib/format';
import type { ThemeMode } from '../types';
import { ActionButton } from './ActionButton';
import { MobileViewToggle } from './MobileViewToggle';
import { ThemeToggle } from './ThemeToggle';

interface AppHeaderProps {
  theme: ThemeMode;
  onThemeToggle: () => void;
  activeView: 'editor' | 'preview';
  onViewChange: (view: 'editor' | 'preview') => void;
  wordCount: number;
  readingMinutes: number;
  characterCount: number;
  lastSavedAt: Date | null;
  onNewDocument: () => void;
  onResetDocument: () => void;
  onImportClick: () => void;
  onDownloadMarkdown: () => void;
  onExportDocx: () => void;
  onExportPdf: () => void;
  isExportingDocx: boolean;
  isExportingPdf: boolean;
}

export function AppHeader({
  theme,
  onThemeToggle,
  activeView,
  onViewChange,
  wordCount,
  readingMinutes,
  characterCount,
  lastSavedAt,
  onNewDocument,
  onResetDocument,
  onImportClick,
  onDownloadMarkdown,
  onExportDocx,
  onExportPdf,
  isExportingDocx,
  isExportingPdf,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto max-w-[1680px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-3 rounded-full border border-border/70 bg-surface/80 px-3 py-2 pr-4 shadow-panel">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-white shadow-glow">
                  <FileText size={18} />
                </div>
                <div className="min-w-0">
                  <h1 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.28em] text-ink">
                    <span className="text-ink/95">Markdown</span>
                    <span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 text-[10px] font-bold tracking-[0.22em] text-accent">
                      Studio
                    </span>
                  </h1>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 xl:max-w-[52rem] xl:items-end">
              <div className="action-strip -mx-1 overflow-x-auto px-1 pb-1">
                <div className="flex w-max min-w-full gap-2 xl:flex-wrap xl:justify-end">
                  <ActionButton
                    icon={<FilePlus2 size={18} />}
                    label="Nuevo"
                    onClick={onNewDocument}
                    variant="primary"
                  />
                  <ActionButton icon={<Upload size={18} />} label="Importar .md" onClick={onImportClick} />
                  <ActionButton
                    icon={<Download size={18} />}
                    label="Guardar .md"
                    onClick={onDownloadMarkdown}
                  />
                  <ActionButton
                    icon={<FileInput size={18} />}
                    label="Exportar .docx"
                    onClick={onExportDocx}
                    busy={isExportingDocx}
                  />
                  <ActionButton
                    icon={<Printer size={18} />}
                    label="Exportar PDF"
                    onClick={onExportPdf}
                    busy={isExportingPdf}
                  />
                  <ActionButton
                    icon={<RotateCcw size={18} />}
                    label="Limpiar"
                    onClick={onResetDocument}
                    variant="danger"
                  />
                  <ThemeToggle theme={theme} onToggle={onThemeToggle} />
                </div>
              </div>

              <div className="action-strip -mx-1 overflow-x-auto px-1 pb-1">
                <div className="flex w-max min-w-full gap-2 xl:flex-wrap xl:justify-end">
                  <div className="rounded-full border border-border/70 bg-surface/75 px-3 py-2 text-sm text-muted">
                    <span className="font-semibold text-ink">{wordCount}</span> palabras
                  </div>
                  <div className="rounded-full border border-border/70 bg-surface/75 px-3 py-2 text-sm text-muted">
                    <span className="font-semibold text-ink">{characterCount}</span> caracteres
                  </div>
                  <div className="rounded-full border border-border/70 bg-surface/75 px-3 py-2 text-sm text-muted">
                    Lectura aprox. <span className="font-semibold text-ink">{readingMinutes} min</span>
                  </div>
                  <div className="rounded-full border border-border/70 bg-surface/75 px-3 py-2 text-sm text-muted">
                    Guardado local <span className="font-semibold text-ink">{formatClock(lastSavedAt)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <MobileViewToggle activeView={activeView} onChange={onViewChange} />
        </div>
      </div>
    </header>
  );
}
