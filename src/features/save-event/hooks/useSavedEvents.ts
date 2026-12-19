import { useQuery } from '@tanstack/react-query';
import { errorMessage } from '@/shared/lib/http';
import { savedQueries } from '../api';

export function useSavedEvents() {
  const saved = useQuery(savedQueries.all());
  return {
    events: saved.data ?? [],
    isLoading: saved.isPending,
    error: saved.isError ? errorMessage(saved.error) : null,
    isRefreshing: saved.isRefetching,
    refresh: () => void saved.refetch(),
  };
}

/** Whether one event is saved, without re-rendering on unrelated changes. */
export function useIsSaved(eventId: string): boolean {
  const { data } = useQuery({
    ...savedQueries.all(),
    select: (events) => events.some((event) => event.id === eventId),
  });
  return data ?? false;
}
