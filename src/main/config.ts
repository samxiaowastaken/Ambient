import { app } from 'electron';
import fs from 'fs';
import path from 'path';
import { Config } from '@shared/types/config';
import {
  CONFIG_VERSION,
  DEFAULT_IDLE_TIMEOUT,
  DEFAULT_GRID_COLUMNS,
  DEFAULT_GRID_ROWS,
  DEFAULT_GRID_GAP,
  DEFAULT_GRID_PADDING,
} from '@shared/constants';

export class ConfigManager {
  private config: Config;
  private configPath: string;

  constructor() {
    const userDataPath = app.getPath('userData');
    this.configPath = path.join(userDataPath, 'config.json');
    this.config = this.getDefaultConfig();
  }

  private getDefaultConfig(): Config {
    return {
      app: {
        version: CONFIG_VERSION,
        firstRun: true,
        launchAtStartup: false,
        minimizeToTray: true,
        showNotifications: true,
        checkForUpdates: true,
        telemetry: false,
        language: 'en',
      },
      display: {
        idleTimeout: DEFAULT_IDLE_TIMEOUT,
        fullscreen: true,
        monitor: 'primary',
        opacity: 1.0,
        blur: false,
        blurAmount: 10,
        showOnAllWorkspaces: false,
        animateEntry: true,
        animateExit: true,
        entryAnimation: 'fade',
        exitAnimation: 'fade',
        preventIdleDuring: {
          fullscreenApps: true,
          presentations: true,
          videoPlayback: true,
        },
      },
      widgets: {
        layout: 'grid',
        gridColumns: DEFAULT_GRID_COLUMNS,
        gridRows: DEFAULT_GRID_ROWS,
        gap: DEFAULT_GRID_GAP,
        padding: DEFAULT_GRID_PADDING,
        enabledWidgets: ['clock'],
        widgetConfigs: {},
        widgetPositions: {
          clock: { x: 1, y: 1, w: 4, h: 2 },
        },
      },
      theme: {
        mode: 'auto',
        activeThemeId: 'default-light',
        activeDarkThemeId: 'default-dark',
        customThemes: [],
        followSystemTheme: true,
        transitionDuration: 300,
      },
      integrations: {},
    };
  }

  async load(): Promise<void> {
    try {
      if (fs.existsSync(this.configPath)) {
        const data = fs.readFileSync(this.configPath, 'utf-8');
        const loadedConfig = JSON.parse(data);
        this.config = this.mergeConfig(this.getDefaultConfig(), loadedConfig);
      } else {
        // First run, create config file
        await this.save();
      }
    } catch (error) {
      console.error('Failed to load config:', error);
      this.config = this.getDefaultConfig();
    }
  }

  save(): void {
    try {
      const dir = path.dirname(this.configPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      fs.writeFileSync(this.configPath, JSON.stringify(this.config, null, 2), 'utf-8');
    } catch (error) {
      console.error('Failed to save config:', error);
    }
  }

  get<K extends keyof Config>(key: K): Config[K];
  get(path: string): any;
  get(pathOrKey: string): any {
    const keys = pathOrKey.split('.');
    let value: any = this.config;

    for (const key of keys) {
      if (value && typeof value === 'object' && key in value) {
        value = value[key];
      } else {
        return undefined;
      }
    }

    return value;
  }

  set(path: string, value: any): void;
  set(updates: Partial<Config>): void;
  set(pathOrUpdates: string | Partial<Config>, value?: any): void {
    if (typeof pathOrUpdates === 'string') {
      // Path-based update
      const keys = pathOrUpdates.split('.');
      let target: any = this.config;

      for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        if (!(key in target)) {
          target[key] = {};
        }
        target = target[key];
      }

      target[keys[keys.length - 1]] = value;
    } else {
      // Object-based update
      this.config = this.mergeConfig(this.config, pathOrUpdates);
    }

    this.save();
  }

  getAll(): Config {
    return { ...this.config };
  }

  reset(): void {
    this.config = this.getDefaultConfig();
    this.save();
  }

  private mergeConfig(target: any, source: any): any {
    const result = { ...target };

    for (const key in source) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        result[key] = this.mergeConfig(target[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    }

    return result;
  }
}
