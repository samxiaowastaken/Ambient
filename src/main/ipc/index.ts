import { ipcMain, nativeTheme } from 'electron';
import { WindowManager } from '../window';
import { ConfigManager } from '../config';
import { IdleDetector } from '../idle';
import { APP_VERSION } from '@shared/constants';

export function setupIPCHandlers(
  windowManager: WindowManager,
  configManager: ConfigManager,
  idleDetector: IdleDetector
) {
  // Config handlers
  ipcMain.handle('config:get', () => {
    return configManager.getAll();
  });

  ipcMain.handle('config:set', (_event, updates) => {
    configManager.set(updates);
    return configManager.getAll();
  });

  ipcMain.handle('config:reset', () => {
    configManager.reset();
    return configManager.getAll();
  });

  // Window handlers
  ipcMain.handle('window:show', () => {
    windowManager.show();
  });

  ipcMain.handle('window:hide', () => {
    windowManager.hide();
    // Restart idle detector when window is hidden
    idleDetector?.restart();
  });

  ipcMain.handle('window:minimize', () => {
    windowManager.minimize();
  });

  ipcMain.handle('window:close', () => {
    windowManager.close();
  });

  // Idle handlers
  ipcMain.handle('idle:status', () => {
    return {
      isIdle: idleDetector.isIdle(),
      idleTime: idleDetector.getIdleTime(),
    };
  });

  ipcMain.handle('idle:set-timeout', (_event, timeout: number) => {
    idleDetector.setTimeout(timeout);
  });

  // Theme handlers
  ipcMain.handle('theme:get-system', () => {
    return nativeTheme.shouldUseDarkColors ? 'dark' : 'light';
  });

  // App handlers
  ipcMain.handle('app:version', () => {
    return APP_VERSION;
  });

  ipcMain.handle('app:quit', () => {
    require('electron').app.quit();
  });

  // Listen for system theme changes
  nativeTheme.on('updated', () => {
    const window = windowManager.getWindow();
    if (window) {
      const mode = nativeTheme.shouldUseDarkColors ? 'dark' : 'light';
      window.webContents.send('theme:system-changed', mode);
    }
  });
}
