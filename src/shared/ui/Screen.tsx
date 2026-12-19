import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cn } from '../lib/utils';
import { OfflineBanner } from './OfflineBanner';

interface ScreenProps {
  children: ReactNode;
  /** Off for screens whose list scrolls edge to edge and pads itself. */
  padded?: boolean;
  className?: string;
}

/**
 * Background, top safe area, offline banner and side gutter for every
 * screen.
 * Insets come from a hook: className on the library's SafeAreaView
 * would be silently dropped by NativeWind.
 */
export function Screen({ children, padded = true, className }: ScreenProps) {
  const insets = useSafeAreaInsets();
  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
      <OfflineBanner />
      <View className={cn('flex-1', padded && 'px-gutter', className)}>
        {children}
      </View>
    </View>
  );
}
