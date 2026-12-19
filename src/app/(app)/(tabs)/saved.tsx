import { router } from 'expo-router';
import { View } from 'react-native';
import { EventList } from '@/entities/event';
import { SaveButton, useSavedEvents } from '@/features/save-event';
import { Screen, Text } from '@/shared/ui';

export default function SavedScreen() {
  const saved = useSavedEvents();

  return (
    <Screen padded={false}>
      <View className="px-gutter pt-2 pb-1">
        <Text variant="headline">Saved</Text>
      </View>
      <EventList
        events={saved.events}
        isLoading={saved.isLoading}
        error={saved.error}
        isRefreshing={saved.isRefreshing}
        onRefresh={saved.refresh}
        onOpen={(event) =>
          router.push({ pathname: '/events/[id]', params: { id: event.id } })
        }
        renderAction={(event) => <SaveButton event={event} />}
        emptyTitle="Nothing saved yet"
        emptyMessage="Tap the heart on any event to keep it here."
      />
    </Screen>
  );
}
