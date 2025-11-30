import { create } from 'zustand';
import { Theme, ThemeMode } from '@shared/types/theme';
import { defaultLightTheme, defaultDarkTheme, getThemeById } from '../lib/themes';
import { applyThemeToDOM } from '@shared/utils/theme';

interface ThemeStore {
  currentTheme: Theme;
  mode: ThemeMode;
  systemTheme: 'light' | 'dark';
  setMode: (mode: ThemeMode) => void;
  setTheme: (theme: Theme) => void;
  setSystemTheme: (theme: 'light' | 'dark') => void;
  resolveTheme: () => Theme;
}

export const useThemeStore = create<ThemeStore>((set, get) => ({
  currentTheme: defaultLightTheme,
  mode: 'auto',
  systemTheme: 'light',

  setMode: (mode: ThemeMode) => {
    set({ mode });
    const theme = get().resolveTheme();
    applyThemeToDOM(theme);
  },

  setTheme: (theme: Theme) => {
    set({ currentTheme: theme });
    applyThemeToDOM(theme);
  },

  setSystemTheme: (systemTheme: 'light' | 'dark') => {
    set({ systemTheme });
    const { mode } = get();
    if (mode === 'auto') {
      const theme = get().resolveTheme();
      applyThemeToDOM(theme);
    }
  },

  resolveTheme: (): Theme => {
    const { mode, currentTheme, systemTheme } = get();

    if (mode === 'auto') {
      return systemTheme === 'dark' ? defaultDarkTheme : defaultLightTheme;
    } else if (mode === 'dark') {
      return defaultDarkTheme;
    } else {
      return defaultLightTheme;
    }
  },
}));
