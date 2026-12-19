import type { ErrorBoundaryProps } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';
import { captureError } from '../lib/monitoring';
import { ErrorState } from './StateView';

/**
 * Expo Router renders this when a screen throws while rendering. Export
 * it from a route file as `ErrorBoundary`; it reports, then offers a retry
 * instead of a white screen.
 */
export function RouteError({ error, retry }: ErrorBoundaryProps) {
  useEffect(() => {
    captureError(error, { boundary: 'route' });
  }, [error]);

  return (
    // A plain View: this can render above the providers, where safe-area
    // insets don't exist yet.
    <View className="flex-1 bg-background">
      <ErrorState message="This screen hit a problem." onRetry={retry} />
    </View>
  );
}
