import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { StorageKeys, zustandStorage } from '../lib/storage';

// UI state only. Server data belongs in TanStack Query's cache; a copy
// here would go stale and disagree with it.
export type ThemeMode = 'system' | 'light' | 'dark';

interface UIState {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      themeMode: 'system',
      setThemeMode: (themeMode) => set({ themeMode }),
    }),
    {
      name: StorageKeys.ui,
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
