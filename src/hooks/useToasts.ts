import { useState } from 'react';

import type { ToastItem, ToastTone } from '../types';

interface ShowToastOptions {
  title: string;
  description?: string;
  tone?: ToastTone;
}

export function useToasts() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = (id: string) => {
    setToasts((currentToasts) => currentToasts.filter((toast) => toast.id !== id));
  };

  const showToast = ({ title, description, tone = 'info' }: ShowToastOptions) => {
    const id = crypto.randomUUID();

    setToasts((currentToasts) => [...currentToasts, { id, title, description, tone }]);

    window.setTimeout(() => {
      removeToast(id);
    }, 3600);
  };

  return {
    toasts,
    showToast,
    removeToast,
  };
}
