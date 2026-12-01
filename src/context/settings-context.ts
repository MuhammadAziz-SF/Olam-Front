import { createContext, useContext } from 'react';

export interface SettingsContextValue {
  settings: Record<string, unknown>;
  isLoading: boolean;
  getSetting: <T>(key: string, defaultValue: T) => T;
}

export const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
}
