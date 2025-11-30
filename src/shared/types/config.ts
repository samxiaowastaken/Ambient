import { WidgetPosition } from './widget';

export interface AppConfig {
  version: string;
  firstRun: boolean;
  launchAtStartup: boolean;
  minimizeToTray: boolean;
  showNotifications: boolean;
  checkForUpdates: boolean;
  telemetry: boolean;
  language: string;
}

export interface DisplayConfig {
  idleTimeout: number;
  fullscreen: boolean;
  monitor: 'primary' | 'all' | string;
  opacity: number;
  blur: boolean;
  blurAmount: number;
  showOnAllWorkspaces: boolean;
  animateEntry: boolean;
  animateExit: boolean;
  entryAnimation: 'fade' | 'slide' | 'scale';
  exitAnimation: 'fade' | 'slide' | 'scale';
  preventIdleDuring: {
    fullscreenApps: boolean;
    presentations: boolean;
    videoPlayback: boolean;
  };
}

export interface WidgetsConfig {
  layout: 'grid' | 'freeform';
  gridColumns: number;
  gridRows: number;
  gap: number;
  padding: number;
  enabledWidgets: string[];
  widgetConfigs: Record<string, any>;
  widgetPositions: Record<string, WidgetPosition>;
}

export interface ThemeConfig {
  mode: 'light' | 'dark' | 'auto';
  activeThemeId: string;
  activeDarkThemeId: string;
  customThemes: any[];
  followSystemTheme: boolean;
  transitionDuration: number;
}

export interface WeatherIntegration {
  provider: string;
  apiKey: string;
  location: {
    type: 'auto' | 'manual' | 'coordinates';
    city?: string;
    coordinates?: {
      lat: number;
      lon: number;
    };
  };
}

export interface CalendarIntegration {
  provider: string;
  enabled: boolean;
  calendars: string[];
  credentials: any;
}

export interface MediaIntegration {
  providers: string[];
  preferredProvider: string;
}

export interface IntegrationsConfig {
  weather?: WeatherIntegration;
  calendar?: CalendarIntegration;
  media?: MediaIntegration;
}

export interface Config {
  app: AppConfig;
  display: DisplayConfig;
  widgets: WidgetsConfig;
  theme: ThemeConfig;
  integrations: IntegrationsConfig;
}
