import type { Event } from '@/entities/event';

/** Case- and accent-insensitive, so "cafe" finds "Café". */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

/**
 * Every word of the query must appear somewhere in the event's title,
 * venue, city or category, in any order: "jazz lisbon" finds a jazz
 * night in Lisbon.
 */
export function searchEvents(events: readonly Event[], query: string): Event[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [...events];

  return events.filter((event) => {
    const haystack = normalize(
      `${event.title} ${event.venue} ${event.city} ${event.category}`,
    );
    return words.every((word) => haystack.includes(word));
  });
}
