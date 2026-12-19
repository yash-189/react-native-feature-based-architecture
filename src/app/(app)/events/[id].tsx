import { useLocalSearchParams } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { EventDetails, useEvent } from '@/entities/event';
import { SaveButton } from '@/features/save-event';
import { errorMessage } from '@/shared/lib/http';
import { theme } from '@/shared/theme';
import { ErrorState, Skeleton } from '@/shared/ui';

// ScrollView is outside NativeWind's reach for content padding.
const CONTENT = { padding: theme.gutter, paddingBottom: theme.spacing[12] };

export default function EventScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = useEvent(id);

  if (event.isPending) {
    return (
      <View className="flex-1 gap-4 bg-background p-gutter">
        <Skeleton className="aspect-video" />
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-24" />
      </View>
    );
  }

  if (event.isError) {
    return (
      <View className="flex-1 bg-background">
        <ErrorState
          message={errorMessage(event.error)}
          onRetry={() => void event.refetch()}
        />
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={CONTENT}
    >
      <EventDetails
        event={event.data}
        action={<SaveButton event={event.data} />}
      />
    </ScrollView>
  );
}
