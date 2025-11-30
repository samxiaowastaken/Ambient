import { useEffect } from 'react';
import { useConfigStore } from '../stores/config';

export function useConfig() {
  const { config, isLoading, error, loadConfig, updateConfig, resetConfig } = useConfigStore();

  useEffect(() => {
    loadConfig();
  }, [loadConfig]);

  return {
    config,
    isLoading,
    error,
    updateConfig,
    resetConfig,
  };
}

export function useConfigValue<T>(path: string): T | undefined {
  const { config } = useConfig();

  if (!config) return undefined;

  const keys = path.split('.');
  let value: any = config;

  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      return undefined;
    }
  }

  return value as T;
}
