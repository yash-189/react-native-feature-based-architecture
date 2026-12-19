import * as SecureStore from 'expo-secure-store';

// Keychain (iOS) / Keystore (Android). Only the refresh token lives here;
// the access token stays in memory (http/tokens.ts) and is re-minted on
// launch, so nothing long-lived sits in plain storage.
const REFRESH_TOKEN = 'auth.refreshToken';

const OPTIONS: SecureStore.SecureStoreOptions = {
  // Readable after the first unlock, so background refreshes still work.
  keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK,
};

export const secure = {
  getRefreshToken: () => SecureStore.getItemAsync(REFRESH_TOKEN, OPTIONS),
  setRefreshToken: (token: string) =>
    SecureStore.setItemAsync(REFRESH_TOKEN, token, OPTIONS),
  clear: () => SecureStore.deleteItemAsync(REFRESH_TOKEN, OPTIONS),
};
