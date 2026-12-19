import { router } from 'expo-router';
import { View } from 'react-native';
import { EventList } from '@/entities/event';
import { SearchBar, useEventSearch } from '@/features/browse-events';
import { SaveButton } from '@/features/save-event';
import { Screen, Text } from '@/shared/ui';

export default function DiscoverScreen() {
  const search = useEventSearch();

  return (
    <Screen padded={false}>
      <View className="gap-3 px-gutter pt-2 pb-1">
        <Text variant="headline">Discover</Text>
        <SearchBar value={search.query} onChange={search.setQuery} />
      </View>
      <EventList
        events={search.results}
        isLoading={search.isLoading}
        error={search.error}
        isRefreshing={search.isRefreshing}
        onRefresh={search.refresh}
        onOpen={(event) =>
          router.push({ pathname: '/events/[id]', params: { id: event.id } })
        }
        renderAction={(event) => <SaveButton event={event} />}
      />
    </Screen>
  );
}
