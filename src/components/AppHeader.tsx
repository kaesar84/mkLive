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
  const metricPillClass =
    'rounded-full border border-white/50 bg-white/58 px-3 py-2 text-sm text-muted backdrop-blur-xl transition duration-200 hover:border-accent/32 hover:bg-white/84 hover:text-accent hover:shadow-[0_18px_34px_-26px_rgba(78,112,221,0.18)] dark:border-border dark:bg-surface dark:hover:border-accent/38 dark:hover:bg-surface-strong dark:hover:text-accent';

  return (
    <header className="sticky top-0 z-40 border-b border-white/35 bg-canvas/60 backdrop-blur-2xl dark:border-border dark:bg-canvas/88">
      <div className="mx-auto max-w-[1680px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-4 rounded-[1.85rem] border border-white/50 bg-white/68 px-4 py-3 pr-6 shadow-panel backdrop-blur-xl transition duration-200 hover:border-accent/36 hover:bg-white/92 hover:shadow-[0_28px_58px_-36px_rgba(78,112,221,0.22)] dark:border-border dark:bg-surface dark:hover:border-accent/38 dark:hover:bg-surface-strong dark:hover:shadow-[0_24px_48px_-36px_rgba(1,4,9,0.76)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-[1.2rem] bg-accent text-white shadow-glow dark:text-canvas">
                  <FileText size={20} />
                </div>
                <div className="min-w-0">
                  <h1 className="flex items-center gap-3 text-[20px] font-semibold tracking-[-0.04em] text-ink sm:text-[24px]">
                    <span className="text-ink">Markdown</span>
                    <span className="rounded-full border border-highlight/20 bg-highlight/12 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-highlight dark:border-highlight/30 dark:bg-highlight/10">
                      Studio
                    </span>
                  </h1>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 xl:max-w-[52rem] xl:items-end">
              <div className="action-strip -mx-1 overflow-x-auto px-1 py-1">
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

              <div className="action-strip -mx-1 overflow-x-auto px-1 py-1">
                <div className="flex w-max min-w-full gap-2 xl:flex-wrap xl:justify-end">
                  <div className={metricPillClass}>
                    <span className="font-semibold text-ink">{wordCount}</span> palabras
                  </div>
                  <div className={metricPillClass}>
                    <span className="font-semibold text-ink">{characterCount}</span> caracteres
                  </div>
                  <div className={metricPillClass}>
                    Lectura aprox. <span className="font-semibold text-ink">{readingMinutes} min</span>
                  </div>
                  <div className={metricPillClass}>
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
