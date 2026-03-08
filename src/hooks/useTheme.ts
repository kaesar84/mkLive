import { useEffect } from 'react';

import { STORAGE_KEYS } from '../lib/constants';
import { applyTheme, resolveInitialTheme } from '../lib/theme';
import type { ThemeMode } from '../types';
import { usePersistentState } from './usePersistentState';

export function useTheme() {
  const [theme, setTheme] = usePersistentState<ThemeMode>(STORAGE_KEYS.theme, resolveInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return {
    theme,
    setTheme,
    toggleTheme: () => {
      setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
    },
  };
}
