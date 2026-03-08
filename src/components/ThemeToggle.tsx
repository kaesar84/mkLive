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
      className="inline-flex h-11 items-center gap-2 rounded-2xl border border-border/80 bg-surface/85 px-4 text-sm font-semibold text-ink transition hover:border-border-strong hover:bg-surface-strong/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
    >
      {isDark ? <SunMedium size={18} /> : <MoonStar size={18} />}
      <span>{isDark ? 'Claro' : 'Oscuro'}</span>
    </button>
  );
}
