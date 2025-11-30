import { useEffect } from 'react';
import { useAppStore } from './stores/app';
import { useTheme } from './hooks/use-theme';
import { Standby } from './screens/Standby';
import { Settings } from './screens/Settings';

export function App() {
  const { currentScreen, setStandbyVisible } = useAppStore();
  const { theme } = useTheme();

  useEffect(() => {
    // Listen for standby show/hide events from main process
    window.electronAPI.on('standby:show', () => {
      setStandbyVisible(true);
    });

    window.electronAPI.on('standby:hide', () => {
      setStandbyVisible(false);
    });
  }, [setStandbyVisible]);

  useEffect(() => {
    // Apply theme on mount and when it changes
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme.mode);
  }, [theme]);

  return (
    <div className="h-screen w-screen">
      {currentScreen === 'standby' && <Standby />}
      {currentScreen === 'settings' && <Settings />}
    </div>
  );
}
