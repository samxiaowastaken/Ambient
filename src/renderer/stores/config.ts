import { create } from 'zustand';
import { Config } from '@shared/types/config';

interface ConfigStore {
  config: Config | null;
  isLoading: boolean;
  error: Error | null;
  loadConfig: () => Promise<void>;
  updateConfig: (updates: Partial<Config>) => Promise<void>;
  resetConfig: () => Promise<void>;
}

export const useConfigStore = create<ConfigStore>((set, get) => ({
  config: null,
  isLoading: false,
  error: null,

  loadConfig: async () => {
    set({ isLoading: true, error: null });
    try {
      const config = await window.electronAPI.invoke('config:get');
      set({ config, isLoading: false });
    } catch (error) {
      set({ error: error as Error, isLoading: false });
    }
  },

  updateConfig: async (updates: Partial<Config>) => {
    try {
      const config = await window.electronAPI.invoke('config:set', updates);
      set({ config });
    } catch (error) {
      set({ error: error as Error });
    }
  },

  resetConfig: async () => {
    try {
      const config = await window.electronAPI.invoke('config:reset');
      set({ config });
    } catch (error) {
      set({ error: error as Error });
    }
  },
}));
