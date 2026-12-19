import axios from 'axios';
import { env } from '../env';
import { secure } from '../secure';
import { ApiError, toApiError } from './errors';

// The access token lives in memory only: short-lived, and gone when the
// app is killed. On launch it is re-minted from the refresh token, which
// sits in the Keychain/Keystore. Nothing else in the app touches raw tokens.
let accessToken: string | null = null;
let pending: Promise<string> | null = null;
const expiredListeners = new Set<() => void>();

interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export function getAccessToken(): string | null {
  return accessToken;
}

export async function setTokens(tokens: TokenPair): Promise<void> {
  accessToken = tokens.accessToken;
  await secure.setRefreshToken(tokens.refreshToken);
}

export async function clearTokens(): Promise<void> {
  accessToken = null;
  await secure.clear();
}

export async function hasStoredSession(): Promise<boolean> {
  return (await secure.getRefreshToken()) !== null;
}

/** Called when the refresh token is rejected: the user must sign in again. */
export function onSessionExpired(listener: () => void): () => void {
  expiredListeners.add(listener);
  return () => expiredListeners.delete(listener);
}

/**
 * Mints a new access token. Concurrent callers share one request: ten
 * requests failing with 401 at once cause one refresh, not ten, and
 * the server's refresh-token rotation never sees a reused token.
 */
export function refreshAccessToken(): Promise<string> {
  pending ??= runRefresh().finally(() => {
    pending = null;
  });
  return pending;
}

async function runRefresh(): Promise<string> {
  const refreshToken = await secure.getRefreshToken();
  if (!refreshToken) throw expire();
  try {
    // A bare axios call: the shared client's 401 handler would recurse.
    const { data } = await axios.post<TokenPair>(
      `${env.apiUrl}/auth/refresh`,
      { refreshToken },
      { adapter: 'fetch', timeout: 10_000 },
    );
    await setTokens(data);
    return data.accessToken;
  } catch (error) {
    const apiError = toApiError(error);
    // Offline is not "signed out": keep the session and let the caller
    // fail; the next request retries the refresh.
    if (apiError.isNetwork) throw apiError;
    throw expire();
  }
}

function expire(): ApiError {
  void clearTokens();
  for (const listener of expiredListeners) listener();
  return new ApiError(
    'Your session has ended. Please sign in again.',
    401,
    'session_expired',
  );
}
