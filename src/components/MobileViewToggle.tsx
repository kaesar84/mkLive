import { Eye, PenSquare } from 'lucide-react';

import type { MobileView } from '../types';

interface MobileViewToggleProps {
  activeView: MobileView;
  onChange: (view: MobileView) => void;
}

export function MobileViewToggle({ activeView, onChange }: MobileViewToggleProps) {
  return (
    <div className="flex rounded-2xl border border-border/80 bg-surface/70 p-1 lg:hidden">
      <button
        type="button"
        onClick={() => onChange('editor')}
        className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
          activeView === 'editor'
            ? 'bg-surface-strong text-ink shadow-panel'
            : 'text-muted hover:text-ink'
        }`}
        aria-pressed={activeView === 'editor'}
      >
        <PenSquare size={16} />
        Editor
      </button>
      <button
        type="button"
        onClick={() => onChange('preview')}
        className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
          activeView === 'preview'
            ? 'bg-surface-strong text-ink shadow-panel'
            : 'text-muted hover:text-ink'
        }`}
        aria-pressed={activeView === 'preview'}
      >
        <Eye size={16} />
        Preview
      </button>
    </div>
  );
}
