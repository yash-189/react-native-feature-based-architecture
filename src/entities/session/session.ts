import {
  ApiError,
  clearTokens,
  hasStoredSession,
  onSessionExpired,
  refreshAccessToken,
} from '@/shared/lib/http';
import { setMonitoringUser } from '@/shared/lib/monitoring';
import { queryClient } from '@/shared/lib/query';
import { StorageKeys, storage } from '@/shared/lib/storage';
import { fetchMe, revokeSession } from './api';
import { useSessionStore } from './store';
import type { User } from './types';

/** Launch must not wait on a slow network: past this, use the cached user. */
const RESTORE_TIMEOUT_MS = 5000;

export function startSession(user: User): void {
  storage.setJSON(StorageKeys.user, user);
  setMonitoringUser({ id: user.id });
  useSessionStore.setState({ user, status: 'signedIn' });
}

/** Clears tokens, the cached user and every cached query. Skipping the
 *  query cache would show the previous user's data to the next one. */
async function endSession(): Promise<void> {
  await clearTokens();
  storage.remove(StorageKeys.user);
  queryClient.clear();
  setMonitoringUser(null);
  useSessionStore.setState({ user: null, status: 'signedOut' });
}

export async function signOut(): Promise<void> {
  // Best effort: the local session ends even if the server can't be told.
  await revokeSession().catch(() => undefined);
  await endSession();
}

/**
 * Run once at launch, before the splash hides. Re-mints the access token
 * from the stored refresh token. Offline or slow, it signs the cached user
 * in rather than holding the splash or signing them out; the next request
 * retries the refresh.
 */
let restoring: Promise<void> | null = null;

export function restoreSession(): Promise<void> {
  restoring ??= runRestore();
  return restoring;
}

async function runRestore(): Promise<void> {
  onSessionExpired(() => void endSession());

  if (!(await hasStoredSession())) {
    useSessionStore.setState({ status: 'signedOut' });
    return;
  }

  const cached = storage.getJSON<User>(StorageKeys.user);
  try {
    const user = await withTimeout(
      refreshAccessToken().then(fetchMe),
      RESTORE_TIMEOUT_MS,
    );
    startSession(user);
  } catch (error) {
    const unreachable =
      error === TIMEOUT || (error instanceof ApiError && error.isNetwork);
    if (unreachable && cached) startSession(cached);
    else await endSession();
  }
}

const TIMEOUT = Symbol('timeout');

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(TIMEOUT), ms);
    promise.then(resolve, reject).finally(() => clearTimeout(timer));
  });
}
