import { contextBridge, ipcRenderer } from 'electron';
import type { IPCChannel } from '@shared/types/ipc';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // IPC invoke (request-response)
  invoke: <T extends IPCChannel>(channel: T, ...args: any[]) => {
    return ipcRenderer.invoke(channel, ...args);
  },

  // IPC on (listen to events from main)
  on: (channel: string, callback: (...args: any[]) => void) => {
    ipcRenderer.on(channel, (_event, ...args) => callback(...args));
  },

  // IPC once (listen to event once)
  once: (channel: string, callback: (...args: any[]) => void) => {
    ipcRenderer.once(channel, (_event, ...args) => callback(...args));
  },

  // IPC removeListener
  removeListener: (channel: string, callback: (...args: any[]) => void) => {
    ipcRenderer.removeListener(channel, callback);
  },
});

// Type declaration for the exposed API
declare global {
  interface Window {
    electronAPI: {
      invoke: <T extends IPCChannel>(channel: T, ...args: any[]) => Promise<any>;
      on: (channel: string, callback: (...args: any[]) => void) => void;
      once: (channel: string, callback: (...args: any[]) => void) => void;
      removeListener: (channel: string, callback: (...args: any[]) => void) => void;
    };
  }
}
