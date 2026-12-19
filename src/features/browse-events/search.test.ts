import type { Event } from '@/entities/event';
import { searchEvents } from './search';

function event(overrides: Partial<Event>): Event {
  return {
    id: '1',
    title: 'Untitled',
    startsAt: '2027-01-01T20:00:00.000Z',
    venue: 'Hall',
    city: 'Lisbon',
    category: 'Music',
    imageUrl: 'https://example.com/a.jpg',
    price: null,
    description: '',
    ...overrides,
  };
}

const events = [
  event({ id: 'jazz', title: 'Late Jazz Session', city: 'Lisbon' }),
  event({ id: 'cafe', title: 'Café Talks', category: 'Talks', city: 'Porto' }),
  event({ id: 'run', title: 'Sunrise Run', category: 'Sport', city: 'Lisbon' }),
];

const ids = (found: Event[]) => found.map((e) => e.id);

describe('searchEvents', () => {
  it('returns everything for an empty query', () => {
    expect(ids(searchEvents(events, '   '))).toEqual(['jazz', 'cafe', 'run']);
  });

  it('ignores case and accents', () => {
    expect(ids(searchEvents(events, 'CAFE'))).toEqual(['cafe']);
  });

  it('needs every word, across fields, in any order', () => {
    expect(ids(searchEvents(events, 'lisbon jazz'))).toEqual(['jazz']);
    expect(ids(searchEvents(events, 'lisbon'))).toEqual(['jazz', 'run']);
  });

  it('finds nothing when one word misses', () => {
    expect(searchEvents(events, 'jazz porto')).toEqual([]);
  });
});
