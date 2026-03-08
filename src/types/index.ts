export type ThemeMode = 'light' | 'dark';

export type MobileView = 'editor' | 'preview';

export type ToastTone = 'success' | 'error' | 'info';

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone: ToastTone;
}
