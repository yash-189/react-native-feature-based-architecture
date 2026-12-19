import { delay, HttpResponse, http } from 'msw';
import { env } from '@/shared/lib/env';
import { events } from '../data/events';
import { db, userFromRequest } from '../db';
import { apiError, unauthorized } from '../respond';

const api = (path: string) => `${env.apiUrl}${path}`;
/** Enough latency that loading states are visible in the demo. */
const LATENCY_MS = 400;

function savedFor(userId: string): Set<string> {
  const saved = db.saved.get(userId) ?? new Set<string>();
  db.saved.set(userId, saved);
  return saved;
}

export const eventHandlers = [
  http.get(api('/events'), async ({ request }) => {
    await delay(LATENCY_MS);
    return userFromRequest(request)
      ? HttpResponse.json(events)
      : unauthorized();
  }),

  http.get(api('/events/:id'), async ({ request, params }) => {
    await delay(LATENCY_MS);
    if (!userFromRequest(request)) return unauthorized();
    const event = events.find((item) => item.id === params.id);
    return event
      ? HttpResponse.json(event)
      : apiError(404, 'not_found', 'This event no longer exists.');
  }),

  http.get(api('/me/saved'), async ({ request }) => {
    await delay(LATENCY_MS);
    const userId = userFromRequest(request);
    if (!userId) return unauthorized();
    const saved = savedFor(userId);
    return HttpResponse.json(events.filter((event) => saved.has(event.id)));
  }),

  http.put(api('/me/saved/:id'), ({ request, params }) => {
    const userId = userFromRequest(request);
    if (!userId) return unauthorized();
    savedFor(userId).add(String(params.id));
    return new HttpResponse(null, { status: 204 });
  }),

  http.delete(api('/me/saved/:id'), ({ request, params }) => {
    const userId = userFromRequest(request);
    if (!userId) return unauthorized();
    savedFor(userId).delete(String(params.id));
    return new HttpResponse(null, { status: 204 });
  }),
];
