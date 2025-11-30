import { create } from 'zustand';

type Screen = 'standby' | 'settings';

interface AppStore {
  isStandbyVisible: boolean;
  currentScreen: Screen;
  setStandbyVisible: (visible: boolean) => void;
  setCurrentScreen: (screen: Screen) => void;
  hideStandby: () => void;
  showSettings: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  isStandbyVisible: false,
  currentScreen: 'standby',

  setStandbyVisible: (visible: boolean) => {
    set({ isStandbyVisible: visible });
  },

  setCurrentScreen: (screen: Screen) => {
    set({ currentScreen: screen });
  },

  hideStandby: async () => {
    set({ isStandbyVisible: false });
    await window.electronAPI.invoke('window:hide');
  },

  showSettings: () => {
    set({ currentScreen: 'settings' });
  },
}));
