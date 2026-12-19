import { queryOptions, useQuery } from '@tanstack/react-query';
import { queryKeys, STALE } from '@/shared/lib/query';
import { getEvent, getEvents } from './api';

// Each key is paired with its fetch once, here, so two features can't
// read one cache entry through different requests.
export const eventQueries = {
  list: () =>
    queryOptions({
      queryKey: queryKeys.events.list(),
      queryFn: getEvents,
      staleTime: STALE.long,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: queryKeys.events.detail(id),
      queryFn: () => getEvent(id),
      staleTime: STALE.long,
    }),
};

export function useEvent(id: string) {
  return useQuery(eventQueries.detail(id));
}
