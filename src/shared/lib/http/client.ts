import axios, { type InternalAxiosRequestConfig } from 'axios';
import { env } from '../env';
import { captureError } from '../monitoring';
import { toApiError } from './errors';
import { getAccessToken, refreshAccessToken } from './tokens';

interface RetriableConfig extends InternalAxiosRequestConfig {
  retried?: boolean;
}

// A 401 from sign-in itself (wrong code) is the answer, not an expired
// token; refreshing would replace the server's message with "session ended".
const AUTH_PATH = /^\/?auth\//;

export const http = axios.create({
  baseURL: env.apiUrl,
  // React Native's fetch, so every request goes through one network path
  // (and the dev mock server intercepts it).
  adapter: 'fetch',
  timeout: 15_000,
});

http.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(undefined, async (error) => {
  const config = error.config as RetriableConfig | undefined;
  const status = error.response?.status;

  // Expired access token: refresh once, retry once. A second 401 means
  // the refreshed token is also refused, and that error goes to the caller.
  if (
    status === 401 &&
    config &&
    !config.retried &&
    !AUTH_PATH.test(config.url ?? '')
  ) {
    config.retried = true;
    await refreshAccessToken();
    return http(config);
  }

  const apiError = toApiError(error);
  // Offline and 4xx are expected; only server faults are worth a report.
  if (apiError.status !== null && apiError.status >= 500) {
    captureError(apiError, { url: config?.url, method: config?.method });
  }
  throw apiError;
});
