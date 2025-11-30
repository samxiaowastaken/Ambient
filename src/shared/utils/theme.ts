import { Theme } from '../types/theme';

export function applyThemeToDOM(theme: Theme) {
  const root = document.documentElement;

  // Remove previous theme class
  root.classList.remove('light', 'dark');

  // Add current theme class
  root.classList.add(theme.mode);

  // Apply CSS variables
  Object.entries(theme.colors).forEach(([key, value]) => {
    const cssVar = `--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
    const hslValue = value.replace('hsl(', '').replace(')', '');
    root.style.setProperty(cssVar, hslValue);
  });

  // Apply border radius
  root.style.setProperty('--radius', theme.borderRadius.lg);
}

export function getHSLValues(hslString: string): string {
  return hslString.replace('hsl(', '').replace(')', '');
}
