import { MoonStar, SunMedium } from 'lucide-react';

import type { ThemeMode } from '../types';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex h-10 items-center gap-2.5 rounded-full border border-white/50 bg-white/62 px-4 text-[13px] font-semibold tracking-[-0.01em] text-ink shadow-[0_16px_36px_-28px_rgba(15,23,42,0.26)] backdrop-blur-xl transition duration-200 ease-out hover:-translate-y-px hover:border-accent/36 hover:bg-white/88 hover:text-accent hover:shadow-[0_24px_44px_-28px_rgba(78,112,221,0.24)] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:border-border dark:bg-surface dark:text-ink dark:shadow-[0_18px_38px_-30px_rgba(1,4,9,0.78)] dark:hover:border-accent/45 dark:hover:bg-surface-strong dark:hover:text-accent dark:hover:shadow-[0_22px_42px_-30px_rgba(1,4,9,0.9)]"
      aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
    >
      {isDark ? <SunMedium size={18} /> : <MoonStar size={18} />}
      <span>{isDark ? 'Claro' : 'Oscuro'}</span>
    </button>
  );
}
