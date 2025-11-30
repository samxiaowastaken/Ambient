import { app, BrowserWindow } from 'electron';
import path from 'path';
import { WindowManager } from './window';
import { IdleDetector } from './idle';
import { ConfigManager } from './config';
import { setupIPCHandlers } from './ipc';

// Handle creating/removing shortcuts on Windows when installing/uninstalling
if (require('electron-squirrel-startup')) {
  app.quit();
}

let windowManager: WindowManager;
let idleDetector: IdleDetector;
let configManager: ConfigManager;

async function initialize() {
  // Initialize config manager
  configManager = new ConfigManager();
  await configManager.load();

  // Initialize window manager
  windowManager = new WindowManager(configManager);

  // Setup IPC handlers
  setupIPCHandlers(windowManager, configManager, idleDetector);

  // Initialize idle detector
  idleDetector = new IdleDetector(
    configManager.get('display.idleTimeout'),
    () => {
      windowManager.show();
    }
  );
  idleDetector.start();

  // Create main window
  await windowManager.createWindow();

  // Hide window initially (will show on idle)
  windowManager.hide();
}

app.whenReady().then(initialize);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', async () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    await windowManager.createWindow();
  }
});

app.on('before-quit', () => {
  idleDetector?.stop();
  configManager?.save();
});

// Handle process errors
process.on('uncaughtException', (error) => {
  console.error('Uncaught exception:', error);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason);
});
