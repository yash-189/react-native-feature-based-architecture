// Real HTTP calls; in development the mock server (src/mocks) answers them.
// Owned by this feature: no other flow reads or writes saved events.
import { queryOptions } from '@tanstack/react-query';
import { z } from 'zod';
import { eventSchema } from '@/entities/event';
import { http, parseResponse } from '@/shared/lib/http';
import { queryKeys } from '@/shared/lib/query';

export async function getSavedEvents() {
  const { data } = await http.get('/me/saved');
  return parseResponse(z.array(eventSchema), data, 'GET /me/saved');
}

export async function setSaved(eventId: string, saved: boolean): Promise<void> {
  const path = `/me/saved/${encodeURIComponent(eventId)}`;
  await (saved ? http.put(path) : http.delete(path));
}

export const savedQueries = {
  all: () =>
    queryOptions({
      queryKey: queryKeys.events.saved(),
      queryFn: getSavedEvents,
    }),
};
