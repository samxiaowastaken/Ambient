# Architecture

This document describes the architecture of Ambient.

## Overview

Ambient follows a modular architecture based on Electron's multi-process model, with a clear separation between system-level operations and UI rendering.

```
┌─────────────────────────────────────────────────────────┐
│                    Ambient Application                   │
├─────────────────────┬───────────────────────────────────┤
│   Main Process      │      Renderer Process             │
│   (Node.js)         │      (Chromium + React)           │
│                     │                                   │
│  ┌──────────────┐   │   ┌─────────────────────────┐    │
│  │ Idle Monitor │   │   │    Standby Display      │    │
│  └──────────────┘   │   │  ┌──────────────────┐   │    │
│                     │   │  │  Widget System   │   │    │
│  ┌──────────────┐   │   │  └──────────────────┘   │    │
│  │ System Tray  │   │   │  ┌──────────────────┐   │    │
│  └──────────────┘   │   │  │  Theme Engine    │   │    │
│                     │   │  └──────────────────┘   │    │
│  ┌──────────────┐   │   │  ┌──────────────────┐   │    │
│  │ Config Mgr   │   │   │  │  UI Components   │   │    │
│  └──────────────┘   │   │  └──────────────────┘   │    │
│                     │   └─────────────────────────┘    │
│         ↕           │              ↕                    │
│      IPC API        │          IPC API                  │
└─────────────────────┴───────────────────────────────────┘
```

## Process Architecture

### Main Process

The main process handles system-level operations:

**Responsibilities**:
- Window lifecycle management
- Idle detection
- System tray integration
- Native notifications
- File system operations
- Auto-update handling
- IPC request handling

**Key Modules**:
- `WindowManager`: Creates and manages windows
- `IdleDetector`: Monitors user activity
- `ConfigManager`: Handles app configuration
- `TrayManager`: System tray operations
- `IPCHandlers`: IPC communication layer

### Renderer Process

The renderer process handles UI rendering:

**Responsibilities**:
- React application rendering
- Widget rendering
- Theme application
- User interactions
- State management
- API calls (weather, calendar, etc.)

**Key Modules**:
- `App`: Root React component
- `WidgetRegistry`: Widget management
- `ThemeProvider`: Theme system
- `StoreProvider`: State management

## Core Systems

### Widget System

The widget system is the heart of Ambient's extensibility.

**Architecture**:

```typescript
interface Widget {
  id: string;
  name: string;
  description: string;
  component: React.ComponentType<WidgetProps>;
  defaultConfig: WidgetConfig;
  configSchema: JSONSchema;
}

interface WidgetProps {
  config: WidgetConfig;
  theme: Theme;
  onConfigChange: (config: WidgetConfig) => void;
}
```

**Widget Lifecycle**:
1. Registration: Widget registers with `WidgetRegistry`
2. Initialization: Widget receives config and theme
3. Rendering: Widget renders with current data
4. Updates: Widget responds to config/theme changes
5. Cleanup: Widget cleans up resources on unmount

**Widget Categories**:
- **Information**: Display data (clock, weather, calendar)
- **Controls**: Interactive elements (media controls, quick actions)
- **System**: System information (battery, CPU, memory)

### Theme System

The theme system provides consistent styling across the application.

**Architecture**:

```typescript
interface Theme {
  mode: 'light' | 'dark' | 'auto';
  colors: ColorPalette;
  typography: Typography;
  spacing: Spacing;
  animations: Animations;
}
```

**Theme Resolution**:
1. User selects theme preference (light/dark/auto)
2. If auto, detect system theme
3. Apply theme to React context
4. All components consume theme via `useTheme()`
5. CSS variables updated for Tailwind

**Custom Themes**:
- Users can create custom color palettes
- Themes stored in config file
- Theme sharing via JSON export/import

### Configuration System

Configuration is managed through a layered approach:

**Layers** (in order of precedence):
1. User overrides (UI settings)
2. User config file (`~/.ambient/config.json`)
3. Default config (built-in)

**Config Structure**:
```typescript
interface Config {
  app: AppConfig;
  display: DisplayConfig;
  widgets: WidgetConfigs;
  theme: ThemeConfig;
  integrations: IntegrationConfigs;
}
```

**Config Sync**:
- Main process owns config file
- Renderer requests config via IPC
- Changes persisted immediately
- Config validation on load

### Idle Detection

Idle detection determines when to show the standby display.

**Detection Method**:
- Use Electron's `powerMonitor.getSystemIdleTime()`
- Poll every 1 second (configurable)
- Threshold default: 5 minutes (configurable)

**Flow**:
1. User stops interacting with computer
2. Idle time increases
3. When threshold reached, emit idle event
4. Main process shows standby window
5. On any user input, hide window and reset timer

**Edge Cases**:
- Don't show if fullscreen video playing
- Don't show during presentations
- Respect "Do Not Disturb" mode

## Data Flow

### State Management

**Zustand Stores**:

```typescript
// App Store
interface AppStore {
  isStandbyVisible: boolean;
  isSettingsOpen: boolean;
  currentScreen: 'standby' | 'settings';
  setStandbyVisible: (visible: boolean) => void;
  // ...
}

// Widget Store
interface WidgetStore {
  enabledWidgets: string[];
  widgetConfigs: Record<string, WidgetConfig>;
  widgetLayout: WidgetLayout;
  updateWidgetConfig: (id: string, config: WidgetConfig) => void;
  // ...
}

// Theme Store
interface ThemeStore {
  currentTheme: Theme;
  availableThemes: Theme[];
  setTheme: (theme: Theme) => void;
  // ...
}
```

### IPC Communication

**Pattern**: Request-Response with type safety

```typescript
// Shared types
interface IPCChannels {
  'config:get': () => Config;
  'config:set': (config: Partial<Config>) => void;
  'idle:status': () => IdleStatus;
  'window:hide': () => void;
  // ...
}

// Main process
ipcMain.handle('config:get', () => configManager.getConfig());

// Renderer process
const config = await ipcRenderer.invoke('config:get');
```

## Directory Structure

```
src/
├── main/                   # Main process
│   ├── index.ts           # Entry point
│   ├── window.ts          # Window management
│   ├── idle.ts            # Idle detection
│   ├── config.ts          # Configuration
│   ├── tray.ts            # System tray
│   └── ipc/               # IPC handlers
│       ├── config.ts
│       ├── window.ts
│       └── index.ts
│
├── renderer/              # Renderer process
│   ├── main.tsx          # Entry point
│   ├── App.tsx           # Root component
│   ├── components/       # Shared components
│   ├── screens/          # Main screens
│   │   ├── Standby/
│   │   └── Settings/
│   ├── stores/           # Zustand stores
│   ├── hooks/            # Custom hooks
│   ├── lib/              # Utilities
│   └── styles/           # Global styles
│
├── widgets/              # Widget implementations
│   ├── clock/
│   ├── weather/
│   ├── calendar/
│   ├── media/
│   └── registry.ts
│
├── shared/               # Shared code
│   ├── types/           # TypeScript types
│   ├── constants/       # Constants
│   └── utils/           # Utilities
│
└── preload/             # Preload script
    └── index.ts
```

## Security Model

### Context Isolation

- Context isolation enabled
- No direct Node.js access from renderer
- All privileged operations via IPC

### Content Security Policy

```
default-src 'self';
script-src 'self';
style-src 'self' 'unsafe-inline';
img-src 'self' data: https:;
connect-src 'self' https://api.weather.com https://calendar.google.com;
```

### API Keys

- Stored securely in main process
- Never exposed to renderer
- Encrypted at rest (for production)

## Performance Optimization

### Widget Lazy Loading

Widgets are loaded on-demand:
```typescript
const ClockWidget = lazy(() => import('./widgets/clock'));
```

### Memoization

Expensive computations are memoized:
```typescript
const formattedTime = useMemo(() =>
  formatTime(currentTime, format),
  [currentTime, format]
);
```

### Virtual Scrolling

If lists become long (e.g., calendar events), use virtualization.

### Debouncing

User inputs are debounced to reduce updates:
```typescript
const debouncedSearch = useDebouncedCallback(search, 300);
```

## Error Handling

### Main Process

```typescript
process.on('uncaughtException', (error) => {
  logger.error('Uncaught exception:', error);
  // Show error dialog
  // Attempt graceful shutdown
});
```

### Renderer Process

```typescript
<ErrorBoundary fallback={<ErrorScreen />}>
  <App />
</ErrorBoundary>
```

### Widget Errors

Each widget is wrapped in an error boundary to prevent cascade failures.

## Logging

- Main process: File-based logging
- Renderer process: Console + remote logging
- Log levels: error, warn, info, debug
- Log rotation for production

## Testing Strategy

### Unit Tests

- Pure functions and utilities
- React hooks
- Store logic

### Integration Tests

- IPC communication
- Widget rendering
- Theme switching

### E2E Tests

- Full application flow
- Idle detection
- Settings changes

---

Last updated: 2025-11-30
