import { z } from 'zod';

// The schema validates every API response, so a server change surfaces as
// one clear parse error here instead of `undefined` deep in a screen.
export const eventSchema = z.object({
  id: z.string(),
  title: z.string(),
  startsAt: z.iso.datetime(),
  venue: z.string(),
  city: z.string(),
  category: z.string(),
  imageUrl: z.url(),
  /** Lowest ticket price; null for free events. */
  price: z.number().nonnegative().nullable(),
  description: z.string(),
});

export type Event = z.infer<typeof eventSchema>;
