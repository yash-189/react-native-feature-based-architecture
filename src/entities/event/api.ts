// Real HTTP calls; in development the mock server (src/mocks) answers them.
import { z } from 'zod';
import { http, parseResponse } from '@/shared/lib/http';
import { eventSchema } from './types';

export async function getEvents() {
  const { data } = await http.get('/events');
  return parseResponse(z.array(eventSchema), data, 'GET /events');
}

export async function getEvent(id: string) {
  const { data } = await http.get(`/events/${encodeURIComponent(id)}`);
  return parseResponse(eventSchema, data, 'GET /events/:id');
}
