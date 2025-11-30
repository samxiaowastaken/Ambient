# Theming Guide

This guide explains how Ambient's theme system works and how to create custom themes.

## Overview

Ambient's theme system provides a consistent design language across the application while allowing full customization. Themes support light/dark modes, custom color palettes, and can follow system preferences.

## Theme Structure

### Theme Interface

```typescript
interface Theme {
  id: string;
  name: string;
  mode: 'light' | 'dark';
  colors: ColorPalette;
  typography: Typography;
  spacing: Spacing;
  borderRadius: BorderRadius;
  shadows: Shadows;
  animations: Animations;
}
```

### Color Palette

```typescript
interface ColorPalette {
  // Base colors
  background: string;      // Main background
  foreground: string;      // Main text color

  // UI colors
  primary: string;         // Primary brand color
  primaryForeground: string;
  secondary: string;       // Secondary color
  secondaryForeground: string;
  muted: string;          // Muted backgrounds
  mutedForeground: string;
  accent: string;         // Accent color
  accentForeground: string;

  // Semantic colors
  destructive: string;     // Error/danger
  destructiveForeground: string;
  warning: string;
  warningForeground: string;
  success: string;
  successForeground: string;
  info: string;
  infoForeground: string;

  // UI elements
  border: string;
  input: string;
  ring: string;           // Focus ring

  // Card
  card: string;
  cardForeground: string;

  // Popover
  popover: string;
  popoverForeground: string;
}
```

## Built-in Themes

### Default Light Theme

```typescript
export const defaultLightTheme: Theme = {
  id: 'default-light',
  name: 'Default Light',
  mode: 'light',
  colors: {
    background: 'hsl(0 0% 100%)',
    foreground: 'hsl(222.2 84% 4.9%)',
    primary: 'hsl(222.2 47.4% 11.2%)',
    primaryForeground: 'hsl(210 40% 98%)',
    // ... more colors
  },
  // ... typography, spacing, etc.
};
```

### Default Dark Theme

```typescript
export const defaultDarkTheme: Theme = {
  id: 'default-dark',
  name: 'Default Dark',
  mode: 'dark',
  colors: {
    background: 'hsl(222.2 84% 4.9%)',
    foreground: 'hsl(210 40% 98%)',
    primary: 'hsl(210 40% 98%)',
    primaryForeground: 'hsl(222.2 47.4% 11.2%)',
    // ... more colors
  },
  // ... typography, spacing, etc.
};
```

## Using Themes

### Theme Provider

Wrap your app with ThemeProvider:

```typescript
import { ThemeProvider } from '@/renderer/providers/theme-provider';

function App() {
  return (
    <ThemeProvider>
      <YourApp />
    </ThemeProvider>
  );
}
```

### useTheme Hook

Access theme in components:

```typescript
import { useTheme } from '@/renderer/hooks/use-theme';

function MyComponent() {
  const { theme, setTheme, mode, setMode } = useTheme();

  return (
    <div style={{ backgroundColor: theme.colors.background }}>
      <button onClick={() => setMode('dark')}>
        Switch to Dark Mode
      </button>
    </div>
  );
}
```

### CSS Variables

Themes are automatically converted to CSS variables:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 222.2 47.4% 11.2%;
  /* ... */
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --primary: 210 40% 98%;
  /* ... */
}
```

### Tailwind Integration

Use theme colors with Tailwind:

```typescript
<div className="bg-background text-foreground">
  <h1 className="text-primary">Title</h1>
  <p className="text-muted-foreground">Description</p>
  <button className="bg-primary text-primary-foreground">
    Click me
  </button>
</div>
```

## Creating Custom Themes

### Step 1: Define Theme

Create a theme object:

```typescript
// themes/ocean.ts
import { Theme } from '@/shared/types/theme';

export const oceanTheme: Theme = {
  id: 'ocean',
  name: 'Ocean',
  mode: 'dark',
  colors: {
    background: 'hsl(210 100% 6%)',
    foreground: 'hsl(180 100% 90%)',
    primary: 'hsl(195 100% 50%)',
    primaryForeground: 'hsl(210 100% 6%)',
    secondary: 'hsl(210 50% 30%)',
    secondaryForeground: 'hsl(180 100% 90%)',
    muted: 'hsl(210 50% 15%)',
    mutedForeground: 'hsl(180 50% 70%)',
    accent: 'hsl(175 100% 40%)',
    accentForeground: 'hsl(210 100% 6%)',
    destructive: 'hsl(0 84% 50%)',
    destructiveForeground: 'hsl(210 40% 98%)',
    warning: 'hsl(38 92% 50%)',
    warningForeground: 'hsl(210 100% 6%)',
    success: 'hsl(142 71% 45%)',
    successForeground: 'hsl(210 100% 6%)',
    info: 'hsl(195 100% 50%)',
    infoForeground: 'hsl(210 100% 6%)',
    border: 'hsl(210 50% 20%)',
    input: 'hsl(210 50% 20%)',
    ring: 'hsl(195 100% 50%)',
    card: 'hsl(210 50% 10%)',
    cardForeground: 'hsl(180 100% 90%)',
    popover: 'hsl(210 50% 10%)',
    popoverForeground: 'hsl(180 100% 90%)',
  },
  typography: {
    fontFamily: {
      sans: 'Inter, system-ui, sans-serif',
      mono: 'JetBrains Mono, monospace',
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
    },
  },
  spacing: {
    unit: 4,
  },
  borderRadius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
  },
  animations: {
    duration: {
      fast: '150ms',
      normal: '250ms',
      slow: '400ms',
    },
    easing: {
      ease: 'ease',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out',
    },
  },
};
```

### Step 2: Register Theme

Add to theme registry:

```typescript
// themes/index.ts
import { oceanTheme } from './ocean';

export const themeRegistry = {
  'default-light': defaultLightTheme,
  'default-dark': defaultDarkTheme,
  'ocean': oceanTheme,
  // ... more themes
};
```

### Step 3: Use Theme

Select theme in settings or programmatically:

```typescript
const { setTheme } = useTheme();
setTheme(oceanTheme);
```

## System Theme Following

### Auto Mode

Enable auto mode to follow system theme:

```typescript
const { setMode } = useTheme();
setMode('auto');
```

### Implementation

```typescript
function useSystemTheme() {
  const [systemMode, setSystemMode] = useState<'light' | 'dark'>(() => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handler = (e: MediaQueryListEvent) => {
      setSystemMode(e.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return systemMode;
}
```

## Theme Switching

### Smooth Transitions

Add transitions when switching themes:

```typescript
function switchTheme(newTheme: Theme) {
  // Add transition class
  document.documentElement.classList.add('theme-transition');

  // Apply theme
  applyTheme(newTheme);

  // Remove transition class after animation
  setTimeout(() => {
    document.documentElement.classList.remove('theme-transition');
  }, 300);
}
```

```css
.theme-transition * {
  transition: background-color 300ms ease,
              color 300ms ease,
              border-color 300ms ease !important;
}
```

## Widget Theme Customization

Widgets can override theme colors:

```typescript
const MyWidget: React.FC<WidgetProps> = ({ theme, config }) => {
  const widgetColors = {
    ...theme.colors,
    ...config.customColors, // Widget-specific colors
  };

  return (
    <div style={{ backgroundColor: widgetColors.background }}>
      {/* Widget content */}
    </div>
  );
};
```

## Theme Export/Import

### Export Theme

```typescript
function exportTheme(theme: Theme) {
  const json = JSON.stringify(theme, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `${theme.id}.json`;
  a.click();

  URL.revokeObjectURL(url);
}
```

### Import Theme

```typescript
async function importTheme(file: File): Promise<Theme> {
  const text = await file.text();
  const theme = JSON.parse(text);

  // Validate theme
  validateTheme(theme);

  return theme;
}
```

## Best Practices

### 1. Use Semantic Colors

Use semantic colors for meaning:
- `destructive` for errors/delete actions
- `warning` for warnings
- `success` for success states
- `info` for informational messages

### 2. Maintain Contrast

Ensure sufficient contrast for accessibility:
- Text on background: minimum 4.5:1 ratio
- Large text: minimum 3:1 ratio
- Use tools like [Contrast Checker](https://webaim.org/resources/contrastchecker/)

### 3. Test Both Modes

Always test themes in both light and dark modes.

### 4. Use HSL Colors

HSL colors are easier to adjust:
```typescript
// Easy to make lighter/darker
'hsl(222.2 47.4% 11.2%)' // Original
'hsl(222.2 47.4% 20%)' // Lighter
'hsl(222.2 47.4% 5%)' // Darker
```

### 5. Provide Fallbacks

Always provide fallback values:
```typescript
const color = theme.colors.primary || '#000000';
```

## Advanced Theming

### Per-Widget Themes

```typescript
interface WidgetThemeOverride {
  widgetId: string;
  themeOverride: Partial<Theme>;
}

const widgetThemes: WidgetThemeOverride[] = [
  {
    widgetId: 'clock',
    themeOverride: {
      colors: {
        primary: 'hsl(200 100% 50%)',
      },
    },
  },
];
```

### Dynamic Theme Generation

Generate themes from a base color:

```typescript
function generateTheme(baseColor: string, mode: 'light' | 'dark'): Theme {
  // Extract hue from base color
  const hue = extractHue(baseColor);

  // Generate palette
  const colors = mode === 'light'
    ? generateLightPalette(hue)
    : generateDarkPalette(hue);

  return {
    id: `generated-${mode}-${hue}`,
    name: `Generated ${mode}`,
    mode,
    colors,
    // ... rest of theme
  };
}
```

---

Last updated: 2025-11-30
