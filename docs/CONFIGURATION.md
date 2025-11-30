# Configuration Guide

This guide explains all configuration options available in Ambient.

## Configuration File

Configuration is stored in JSON format:

- **Location**: `~/.ambient/config.json` (Linux/macOS) or `%APPDATA%\Ambient\config.json` (Windows)
- **Format**: JSON
- **Auto-reload**: Changes are detected and applied automatically

## Configuration Structure

```json
{
  "app": { /* Application settings */ },
  "display": { /* Display settings */ },
  "widgets": { /* Widget configurations */ },
  "theme": { /* Theme settings */ },
  "integrations": { /* Third-party integrations */ }
}
```

## Application Settings

```json
{
  "app": {
    "version": "1.0.0",
    "firstRun": false,
    "launchAtStartup": true,
    "minimizeToTray": true,
    "showNotifications": true,
    "checkForUpdates": true,
    "telemetry": false,
    "language": "en"
  }
}
```

### Options

- **version** (string): Config version for migrations
- **firstRun** (boolean): Whether this is the first run
- **launchAtStartup** (boolean): Start Ambient on system startup
- **minimizeToTray** (boolean): Minimize to system tray instead of taskbar
- **showNotifications** (boolean): Show system notifications
- **checkForUpdates** (boolean): Automatically check for updates
- **telemetry** (boolean): Send anonymous usage data
- **language** (string): UI language (ISO 639-1 code)

## Display Settings

```json
{
  "display": {
    "idleTimeout": 300000,
    "fullscreen": true,
    "monitor": "primary",
    "opacity": 1.0,
    "blur": true,
    "blurAmount": 10,
    "showOnAllWorkspaces": false,
    "animateEntry": true,
    "animateExit": true,
    "entryAnimation": "fade",
    "exitAnimation": "fade",
    "preventIdleDuring": {
      "fullscreenApps": true,
      "presentations": true,
      "videoPlayback": true
    }
  }
}
```

### Options

- **idleTimeout** (number): Milliseconds before showing standby (default: 300000 = 5 minutes)
- **fullscreen** (boolean): Show in fullscreen mode
- **monitor** (string): Which monitor to show on ("primary", "all", or monitor ID)
- **opacity** (number): Window opacity (0.0 to 1.0)
- **blur** (boolean): Apply blur effect to background
- **blurAmount** (number): Blur intensity (0 to 100)
- **showOnAllWorkspaces** (boolean): Show on all virtual desktops
- **animateEntry** (boolean): Animate when showing
- **animateExit** (boolean): Animate when hiding
- **entryAnimation** (string): Entry animation type ("fade", "slide", "scale")
- **exitAnimation** (string): Exit animation type ("fade", "slide", "scale")
- **preventIdleDuring** (object): Conditions that prevent idle activation

## Widget Configuration

```json
{
  "widgets": {
    "layout": "grid",
    "gridColumns": 6,
    "gridRows": 4,
    "gap": 16,
    "padding": 24,
    "enabledWidgets": [
      "clock",
      "weather",
      "calendar",
      "media"
    ],
    "widgetConfigs": {
      "clock": {
        "format": "HH:mm",
        "showSeconds": false,
        "showDate": true,
        "dateFormat": "EEEE, MMMM d",
        "timezone": "local"
      },
      "weather": {
        "location": "auto",
        "units": "metric",
        "showForecast": true,
        "forecastDays": 5,
        "refreshInterval": 600000
      },
      "calendar": {
        "provider": "google",
        "showUpcoming": true,
        "upcomingLimit": 5,
        "refreshInterval": 300000
      },
      "media": {
        "showAlbumArt": true,
        "showProgress": true,
        "enableControls": true
      }
    },
    "widgetPositions": {
      "clock": { "x": 0, "y": 0, "w": 3, "h": 2 },
      "weather": { "x": 3, "y": 0, "w": 3, "h": 2 },
      "calendar": { "x": 0, "y": 2, "w": 4, "h": 2 },
      "media": { "x": 4, "y": 2, "w": 2, "h": 2 }
    }
  }
}
```

### Layout Options

- **layout** (string): Layout type ("grid", "freeform")
- **gridColumns** (number): Number of grid columns
- **gridRows** (number): Number of grid rows
- **gap** (number): Space between widgets (pixels)
- **padding** (number): Padding around widget area (pixels)
- **enabledWidgets** (string[]): IDs of enabled widgets
- **widgetConfigs** (object): Per-widget configuration
- **widgetPositions** (object): Widget positions in grid

### Widget Position

Each widget position has:
- **x** (number): Column position (0-indexed)
- **y** (number): Row position (0-indexed)
- **w** (number): Width in grid units
- **h** (number): Height in grid units

## Theme Settings

```json
{
  "theme": {
    "mode": "auto",
    "activeThemeId": "default-light",
    "activeDarkThemeId": "default-dark",
    "customThemes": [],
    "followSystemTheme": true,
    "transitionDuration": 300
  }
}
```

### Options

- **mode** (string): Theme mode ("light", "dark", "auto")
- **activeThemeId** (string): Active theme when mode is "light"
- **activeDarkThemeId** (string): Active theme when mode is "dark"
- **customThemes** (Theme[]): User-created custom themes
- **followSystemTheme** (boolean): Follow system theme preference
- **transitionDuration** (number): Theme transition duration (ms)

## Integration Settings

```json
{
  "integrations": {
    "weather": {
      "provider": "openweathermap",
      "apiKey": "your-api-key",
      "location": {
        "type": "auto",
        "city": "",
        "coordinates": { "lat": 0, "lon": 0 }
      }
    },
    "calendar": {
      "provider": "google",
      "enabled": false,
      "calendars": [],
      "credentials": {}
    },
    "media": {
      "providers": ["spotify", "apple-music", "system"],
      "preferredProvider": "system"
    },
    "notifications": {
      "enabled": true,
      "providers": []
    }
  }
}
```

### Weather Integration

- **provider** (string): Weather API provider
- **apiKey** (string): API key for the provider
- **location.type** (string): Location method ("auto", "manual", "coordinates")
- **location.city** (string): City name (if type is "manual")
- **location.coordinates** (object): Lat/lon (if type is "coordinates")

### Calendar Integration

- **provider** (string): Calendar provider ("google", "outlook", "caldav")
- **enabled** (boolean): Enable calendar integration
- **calendars** (string[]): Calendar IDs to sync
- **credentials** (object): Authentication credentials (stored securely)

### Media Integration

- **providers** (string[]): Enabled media providers
- **preferredProvider** (string): Default provider to use

## Default Configuration

If no config file exists, these defaults are used:

```json
{
  "app": {
    "version": "1.0.0",
    "firstRun": true,
    "launchAtStartup": false,
    "minimizeToTray": true,
    "showNotifications": true,
    "checkForUpdates": true,
    "telemetry": false,
    "language": "en"
  },
  "display": {
    "idleTimeout": 300000,
    "fullscreen": true,
    "monitor": "primary",
    "opacity": 1.0,
    "blur": false,
    "blurAmount": 10,
    "showOnAllWorkspaces": false,
    "animateEntry": true,
    "animateExit": true,
    "entryAnimation": "fade",
    "exitAnimation": "fade",
    "preventIdleDuring": {
      "fullscreenApps": true,
      "presentations": true,
      "videoPlayback": true
    }
  },
  "widgets": {
    "layout": "grid",
    "gridColumns": 6,
    "gridRows": 4,
    "gap": 16,
    "padding": 24,
    "enabledWidgets": ["clock"],
    "widgetConfigs": {},
    "widgetPositions": {
      "clock": { "x": 1, "y": 1, "w": 4, "h": 2 }
    }
  },
  "theme": {
    "mode": "auto",
    "activeThemeId": "default-light",
    "activeDarkThemeId": "default-dark",
    "customThemes": [],
    "followSystemTheme": true,
    "transitionDuration": 300
  },
  "integrations": {}
}
```

## Programmatic Access

### Reading Configuration

```typescript
// From main process
const config = configManager.getConfig();

// From renderer process
const config = await ipcRenderer.invoke('config:get');
```

### Updating Configuration

```typescript
// From main process
configManager.updateConfig({ app: { launchAtStartup: true } });

// From renderer process
await ipcRenderer.invoke('config:set', {
  app: { launchAtStartup: true }
});
```

### Watching Configuration

```typescript
// React hook
function useConfig<T>(path: string): T {
  const [value, setValue] = useState<T>();

  useEffect(() => {
    const unsubscribe = configStore.subscribe(
      (state) => get(state, path),
      setValue
    );
    return unsubscribe;
  }, [path]);

  return value;
}

// Usage
const idleTimeout = useConfig<number>('display.idleTimeout');
```

## Configuration Validation

Configuration is validated on load:

```typescript
import Ajv from 'ajv';
import configSchema from './config.schema.json';

const ajv = new Ajv();
const validate = ajv.compile(configSchema);

function validateConfig(config: unknown): Config {
  if (!validate(config)) {
    throw new Error(`Invalid config: ${JSON.stringify(validate.errors)}`);
  }
  return config as Config;
}
```

## Migration

Configuration is automatically migrated between versions:

```typescript
function migrateConfig(config: any): Config {
  const version = config.app?.version || '0.0.0';

  // Migrate from 1.0.0 to 1.1.0
  if (semver.lt(version, '1.1.0')) {
    config = migrate_1_0_to_1_1(config);
  }

  // Update version
  config.app.version = currentVersion;

  return config;
}
```

## Security

### Credential Storage

Sensitive data (API keys, tokens) is encrypted:

```typescript
import { safeStorage } from 'electron';

function encryptCredentials(credentials: object): string {
  const json = JSON.stringify(credentials);
  const buffer = safeStorage.encryptString(json);
  return buffer.toString('base64');
}

function decryptCredentials(encrypted: string): object {
  const buffer = Buffer.from(encrypted, 'base64');
  const json = safeStorage.decryptString(buffer);
  return JSON.parse(json);
}
```

### Config File Permissions

Config file has restricted permissions:
- Linux/macOS: `0600` (user read/write only)
- Windows: ACL restricting to current user

---

Last updated: 2025-11-30
