import { QueryClientProvider } from '@tanstack/react-query';
import { colorScheme, useColorScheme } from 'nativewind';
import { type ReactNode, useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Toaster } from 'sonner-native';
import { queryClient } from '@/shared/lib/query';
import { useUIStore } from '@/shared/store/ui.store';

// Dev-only mock backend. The condition is static, so production builds
// drop the branch and the mocks never ship.
if (__DEV__ && process.env.EXPO_PUBLIC_API_MOCKING === 'enabled') {
  const { startMockServer } =
    require('@/mocks/native') as typeof import('@/mocks/native');
  startMockServer();
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <GestureHandlerRootView className="flex-1">
      <SafeAreaProvider>
        <KeyboardProvider>
          <QueryClientProvider client={queryClient}>
            <ThemeSync />
            {children}
            <ThemedToaster />
          </QueryClientProvider>
        </KeyboardProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

/** Applies the saved theme setting. UI reads the result through NativeWind,
 *  so shared/ui never imports the store. */
function ThemeSync() {
  const mode = useUIStore((state) => state.themeMode);
  useEffect(() => {
    colorScheme.set(mode);
  }, [mode]);
  return null;
}

function ThemedToaster() {
  const { colorScheme: scheme } = useColorScheme();
  return (
    <Toaster
      theme={scheme === 'dark' ? 'dark' : 'light'}
      position="top-center"
    />
  );
}
