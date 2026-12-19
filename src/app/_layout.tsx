import '@/shared/theme/global.css';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { restoreSession, useSession } from '@/entities/session';
import { Providers } from '@/providers';
import { initMonitoring, withMonitoring } from '@/shared/lib/monitoring';

export { RouteError as ErrorBoundary } from '@/shared/ui';

initMonitoring();
// Held until the session is known, so a signed-in user never sees a
// flash of the sign-in screen.
void SplashScreen.preventAutoHideAsync();

function RootLayout() {
  const { isHydrating, isSignedIn } = useSession();

  useEffect(() => {
    void restoreSession();
  }, []);

  useEffect(() => {
    if (!isHydrating) void SplashScreen.hideAsync();
  }, [isHydrating]);

  return (
    <Providers>
      {isHydrating ? null : (
        // Guards are mutually exclusive: exactly one group exists at a time.
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={!isSignedIn}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
          <Stack.Protected guard={isSignedIn}>
            <Stack.Screen name="(app)" />
          </Stack.Protected>
        </Stack>
      )}
    </Providers>
  );
}

export default withMonitoring(RootLayout);
