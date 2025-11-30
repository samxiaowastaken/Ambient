import { useEffect } from 'react';
import { useThemeStore } from '../stores/theme';
import { ThemeMode } from '@shared/types/theme';

export function useTheme() {
  const { currentTheme, mode, systemTheme, setMode, setTheme, setSystemTheme, resolveTheme } =
    useThemeStore();

  useEffect(() => {
    // Get initial system theme
    window.electronAPI.invoke('theme:get-system').then((theme: 'light' | 'dark') => {
      setSystemTheme(theme);
    });

    // Listen for system theme changes
    window.electronAPI.on('theme:system-changed', (theme: 'light' | 'dark') => {
      setSystemTheme(theme);
    });
  }, [setSystemTheme]);

  return {
    theme: resolveTheme(),
    mode,
    systemTheme,
    setMode,
    setTheme,
  };
}
