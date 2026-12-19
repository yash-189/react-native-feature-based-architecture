import { createMMKV } from 'react-native-mmkv';
import type { StateStorage } from 'zustand/middleware';

// Fast, synchronous, unencrypted: for preferences and caches only.
// Tokens never go here; see secure.ts.
const mmkv = createMMKV({ id: 'app' });

/** Every key the app writes, so a typo can't orphan data. */
export const StorageKeys = {
  user: 'session.user',
  ui: 'ui.store',
} as const;

type StorageKey = (typeof StorageKeys)[keyof typeof StorageKeys];

export const storage = {
  getJSON<T>(key: StorageKey): T | null {
    const raw = mmkv.getString(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },
  setJSON(key: StorageKey, value: unknown): void {
    mmkv.set(key, JSON.stringify(value));
  },
  remove(key: StorageKey): void {
    mmkv.remove(key);
  },
};

/** Adapter for zustand's persist middleware. */
export const zustandStorage: StateStorage = {
  getItem: (key) => mmkv.getString(key) ?? null,
  setItem: (key, value) => mmkv.set(key, value),
  removeItem: (key) => {
    mmkv.remove(key);
  },
};
