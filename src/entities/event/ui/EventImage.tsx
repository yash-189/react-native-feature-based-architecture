import { Image } from 'expo-image';
import { View } from 'react-native';
import { cn } from '@/shared/lib/utils';

const FILL = { width: '100%', height: '100%' } as const;
const FADE_MS = 200;

interface EventImageProps {
  uri: string;
  className?: string;
}

/** expo-image ignores className, so the box is a View and the image fills it. */
export function EventImage({ uri, className }: EventImageProps) {
  return (
    <View className={cn('aspect-video bg-fill', className)}>
      <Image
        source={{ uri }}
        style={FILL}
        contentFit="cover"
        transition={FADE_MS}
        accessibilityIgnoresInvertColors
      />
    </View>
  );
}
