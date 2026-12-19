import * as Sentry from '@sentry/react-native';
import { env } from './env';

// The only file that talks to Sentry. With no DSN (local, CI, a fresh
// clone) every call is a no-op.
export function initMonitoring(): void {
  if (!env.sentryDsn) return;
  Sentry.init({
    dsn: env.sentryDsn,
    environment: env.variant,
    enabled: !__DEV__,
    tracesSampleRate: env.variant === 'production' ? 0.2 : 1,
  });
}

export function captureError(
  error: unknown,
  context?: Record<string, unknown>,
): void {
  if (__DEV__) {
    // biome-ignore lint/suspicious/noConsole: surfaces errors in dev, where Sentry is off
    console.error(error, context);
  }
  Sentry.captureException(error, context ? { extra: context } : undefined);
}

export function setMonitoringUser(user: { id: string } | null): void {
  Sentry.setUser(user);
}

export const withMonitoring = Sentry.wrap;
