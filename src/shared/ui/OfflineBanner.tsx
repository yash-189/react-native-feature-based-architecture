import { useNetInfo } from '@react-native-community/netinfo';
import { View } from 'react-native';
import { Icon } from './Icon';
import { Text } from './Text';

/** Queries pause offline (lib/query.ts); this tells the user why. */
export function OfflineBanner() {
  const { isConnected } = useNetInfo();
  if (isConnected !== false) return null;

  return (
    <View
      accessibilityRole="alert"
      className="flex-row items-center justify-center gap-2 bg-warning px-gutter py-2"
    >
      <Icon name="offline" size={16} color="background" />
      <Text variant="caption" className="text-background">
        You're offline. Changes will sync when you reconnect.
      </Text>
    </View>
  );
}
