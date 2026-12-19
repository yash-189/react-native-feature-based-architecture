import { FlashList } from '@shopify/flash-list';
import type { ReactNode } from 'react';
import { RefreshControl, View } from 'react-native';
import { theme } from '@/shared/theme';
import { EmptyState, ErrorState, Skeleton } from '@/shared/ui';
import type { Event } from '../types';
import { EventCard } from './EventCard';

/** Stable keys for placeholder rows, which have no ids of their own. */
const SKELETON_KEYS = ['first', 'second', 'third'];
// FlashList is third-party, so its padding takes values, not classes.
const CONTENT = { padding: theme.gutter, paddingBottom: theme.spacing[8] };

interface EventListProps {
  events: Event[];
  isLoading: boolean;
  error: string | null;
  isRefreshing: boolean;
  onRefresh: () => void;
  onOpen: (event: Event) => void;
  /** A per-card control from another feature, passed in by the screen. */
  renderAction?: (event: Event) => ReactNode;
  emptyTitle?: string;
  emptyMessage?: string;
}

export function EventList({
  events,
  isLoading,
  error,
  isRefreshing,
  onRefresh,
  onOpen,
  renderAction,
  emptyTitle = 'No events found',
  emptyMessage = 'Try a different search.',
}: EventListProps) {
  if (isLoading) return <EventListSkeleton />;
  if (error && events.length === 0) {
    return <ErrorState message={error} onRetry={onRefresh} />;
  }

  return (
    <FlashList
      data={events}
      keyExtractor={(event) => event.id}
      contentContainerStyle={CONTENT}
      ItemSeparatorComponent={Separator}
      keyboardDismissMode="on-drag"
      refreshControl={
        <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
      }
      ListEmptyComponent={
        <EmptyState title={emptyTitle} message={emptyMessage} />
      }
      renderItem={({ item }) => (
        <EventCard
          event={item}
          onPress={() => onOpen(item)}
          action={renderAction?.(item)}
        />
      )}
    />
  );
}

function Separator() {
  return <View className="h-4" />;
}

function EventListSkeleton() {
  return (
    <View className="gap-4 p-gutter">
      {SKELETON_KEYS.map((key) => (
        <Skeleton key={key} className="h-64" />
      ))}
    </View>
  );
}
