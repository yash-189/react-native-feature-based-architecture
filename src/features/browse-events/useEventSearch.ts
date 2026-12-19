import { useQuery } from '@tanstack/react-query';
import { useDeferredValue, useMemo, useState } from 'react';
import { eventQueries } from '@/entities/event';
import { errorMessage } from '@/shared/lib/http';
import { searchEvents } from './search';

/** All events load once; search filters them on the device, so results
 *  update on every keystroke with no request and work offline. */
export function useEventSearch() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const events = useQuery(eventQueries.list());

  const results = useMemo(
    () => searchEvents(events.data ?? [], deferredQuery),
    [events.data, deferredQuery],
  );

  return {
    query,
    setQuery,
    results,
    isLoading: events.isPending,
    error: events.isError ? errorMessage(events.error) : null,
    isRefreshing: events.isRefetching,
    refresh: () => void events.refetch(),
  };
}
