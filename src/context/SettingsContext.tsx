import { type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchSettings } from '../api/settings';
import type { ApiSiteSetting } from '../types/api';

import { SettingsContext } from './settings-context';

export function SettingsProvider({ children }: { children: ReactNode }) {
  const { data: settingsArray = [], isLoading } = useQuery({
    queryKey: ['site-settings'],
    queryFn: fetchSettings,
    staleTime: 15 * 1000,
    refetchInterval: 30 * 1000,
  });

  // Convert array to object map
  const settings = settingsArray.reduce((acc, setting: ApiSiteSetting) => {
    acc[setting.key] = setting.value;
    return acc;
  }, {} as Record<string, unknown>);

  const getSetting = <T,>(key: string, defaultValue: T): T => {
    return (settings[key] as T | undefined) ?? defaultValue;
  };

  return (
    <SettingsContext.Provider value={{ settings, isLoading, getSetting }}>
      {children}
    </SettingsContext.Provider>
  );
}
