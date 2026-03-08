import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

import type { ToastItem } from '../types';

interface ToastViewportProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

const toneMap = {
  success: {
    icon: <CheckCircle2 size={18} />,
    className: 'border-success/25 bg-success/10 text-ink',
  },
  error: {
    icon: <AlertCircle size={18} />,
    className: 'border-danger/25 bg-danger/10 text-ink',
  },
  info: {
    icon: <Info size={18} />,
    className: 'border-border/90 bg-surface-strong/95 text-ink',
  },
} as const;

export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  return (
    <div className="pointer-events-none fixed inset-x-4 top-4 z-50 flex flex-col items-end gap-3 sm:inset-x-auto sm:right-4 sm:top-4">
      {toasts.map((toast) => {
        const tone = toneMap[toast.tone];

        return (
          <section
            key={toast.id}
            className={`pointer-events-auto w-full max-w-sm animate-fade-up rounded-2xl border px-4 py-3 shadow-panel backdrop-blur ${tone.className}`}
            role="status"
            aria-live="polite"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5">{tone.icon}</div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{toast.title}</p>
                {toast.description ? (
                  <p className="mt-1 text-sm leading-6 text-muted">{toast.description}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                className="rounded-full p-1 text-muted transition hover:bg-black/5 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 dark:hover:bg-surface dark:hover:text-ink"
                aria-label="Cerrar aviso"
              >
                <X size={16} />
              </button>
            </div>
          </section>
        );
      })}
    </div>
  );
}
