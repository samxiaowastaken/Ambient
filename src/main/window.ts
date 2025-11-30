import { BrowserWindow, screen } from 'electron';
import path from 'path';
import { ConfigManager } from './config';

export class WindowManager {
  private window: BrowserWindow | null = null;
  private config: ConfigManager;

  constructor(config: ConfigManager) {
    this.config = config;
  }

  async createWindow(): Promise<BrowserWindow> {
    const displayConfig = this.config.get('display');
    const primaryDisplay = screen.getPrimaryDisplay();
    const { width, height } = primaryDisplay.workAreaSize;

    this.window = new BrowserWindow({
      width,
      height,
      fullscreen: displayConfig.fullscreen,
      frame: false,
      transparent: false,
      backgroundColor: '#000000',
      show: false,
      webPreferences: {
        preload: path.join(__dirname, '../preload/index.js'),
        contextIsolation: true,
        nodeIntegration: false,
      },
    });

    // Load the app
    if (process.env.VITE_DEV_SERVER_URL) {
      await this.window.loadURL(process.env.VITE_DEV_SERVER_URL);
    } else {
      await this.window.loadFile(path.join(__dirname, '../dist/index.html'));
    }

    // Open DevTools in development
    if (process.env.NODE_ENV === 'development') {
      this.window.webContents.openDevTools();
    }

    // Handle window close
    this.window.on('closed', () => {
      this.window = null;
    });

    return this.window;
  }

  show(): void {
    if (!this.window) return;

    this.window.show();
    this.window.focus();

    // Send event to renderer
    this.window.webContents.send('standby:show');
  }

  hide(): void {
    if (!this.window) return;

    this.window.hide();

    // Send event to renderer
    this.window.webContents.send('standby:hide');
  }

  minimize(): void {
    if (!this.window) return;
    this.window.minimize();
  }

  close(): void {
    if (!this.window) return;
    this.window.close();
  }

  getWindow(): BrowserWindow | null {
    return this.window;
  }

  isVisible(): boolean {
    return this.window?.isVisible() ?? false;
  }
}
