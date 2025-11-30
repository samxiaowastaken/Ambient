import { Config } from './config';

export interface IdleStatus {
  isIdle: boolean;
  idleTime: number;
}

export interface IPCChannels {
  // Config
  'config:get': () => Config;
  'config:set': (config: Partial<Config>) => void;
  'config:reset': () => void;

  // Window
  'window:show': () => void;
  'window:hide': () => void;
  'window:minimize': () => void;
  'window:close': () => void;

  // Idle
  'idle:status': () => IdleStatus;
  'idle:set-timeout': (timeout: number) => void;

  // Theme
  'theme:get-system': () => 'light' | 'dark';

  // App
  'app:version': () => string;
  'app:quit': () => void;
}

export type IPCChannel = keyof IPCChannels;
export type IPCHandler<T extends IPCChannel> = IPCChannels[T];
