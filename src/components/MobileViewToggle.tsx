import { Eye, PenSquare } from 'lucide-react';

import type { MobileView } from '../types';

interface MobileViewToggleProps {
  activeView: MobileView;
  onChange: (view: MobileView) => void;
}

export function MobileViewToggle({ activeView, onChange }: MobileViewToggleProps) {
  return (
    <div className="flex rounded-full border border-white/45 bg-white/58 p-1 shadow-panel backdrop-blur-xl lg:hidden dark:border-border dark:bg-surface">
      <button
        type="button"
        onClick={() => onChange('editor')}
        className={`flex flex-1 items-center justify-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition duration-200 ${
          activeView === 'editor'
            ? 'bg-ink text-white shadow-[0_14px_28px_-20px_rgba(15,23,42,0.45)] dark:border dark:border-border-strong dark:bg-canvas dark:text-ink dark:shadow-[inset_0_1px_0_rgba(230,237,243,0.03),0_12px_24px_-20px_rgba(1,4,9,0.72)]'
            : 'text-muted hover:bg-accent-soft hover:text-accent dark:hover:bg-surface-strong dark:hover:text-accent'
        }`}
        aria-pressed={activeView === 'editor'}
      >
        <PenSquare size={16} />
        Editor
      </button>
      <button
        type="button"
        onClick={() => onChange('preview')}
        className={`flex flex-1 items-center justify-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition duration-200 ${
          activeView === 'preview'
            ? 'bg-ink text-white shadow-[0_14px_28px_-20px_rgba(15,23,42,0.45)] dark:border dark:border-border-strong dark:bg-canvas dark:text-ink dark:shadow-[inset_0_1px_0_rgba(230,237,243,0.03),0_12px_24px_-20px_rgba(1,4,9,0.72)]'
            : 'text-muted hover:bg-accent-soft hover:text-accent dark:hover:bg-surface-strong dark:hover:text-accent'
        }`}
        aria-pressed={activeView === 'preview'}
      >
        <Eye size={16} />
        Preview
      </button>
    </div>
  );
}
