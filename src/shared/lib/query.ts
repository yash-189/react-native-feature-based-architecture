import NetInfo from '@react-native-community/netinfo';
import {
  focusManager,
  onlineManager,
  QueryClient,
} from '@tanstack/react-query';
import { AppState } from 'react-native';
import { ApiError } from './http/errors';

// React Native has no window focus or navigator.onLine, so TanStack Query
// can't tell on its own that the app came back or lost signal.
// Refetch stale data when the app returns to the foreground.
focusManager.setEventListener((setFocused) => {
  const subscription = AppState.addEventListener('change', (state) =>
    setFocused(state === 'active'),
  );
  return () => subscription.remove();
});

// Pause queries and mutations offline; resume them when signal returns.
onlineManager.setEventListener((setOnline) =>
  NetInfo.addEventListener((state) => setOnline(state.isConnected !== false)),
);

const MAX_RETRIES = 2;

export const STALE = {
  short: 30_000,
  long: 5 * 60_000,
} as const;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: STALE.short,
      // A 404 or a bad request fails the same way every time; only the
      // network and server faults are worth another try.
      retry: (failures, error) =>
        failures < MAX_RETRIES &&
        error instanceof ApiError &&
        error.isRetryable,
    },
    mutations: { retry: 0 },
  },
});

/** Every cache key in the app, so two features can't collide on one. */
export const queryKeys = {
  events: {
    all: ['events'] as const,
    list: () => ['events', 'list'] as const,
    detail: (id: string) => ['events', 'detail', id] as const,
    saved: () => ['events', 'saved'] as const,
  },
} as const;
