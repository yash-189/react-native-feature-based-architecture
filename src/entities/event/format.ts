import { formatDateTime, formatMoney } from '@/shared/lib/format';
import type { Event } from './types';

export function formatEventPrice(event: Pick<Event, 'price'>): string {
  return event.price === null || event.price === 0
    ? 'Free'
    : `From ${formatMoney(event.price)}`;
}

export function formatEventWhen(event: Pick<Event, 'startsAt'>): string {
  return formatDateTime(event.startsAt);
}

export function formatEventWhere(event: Pick<Event, 'venue' | 'city'>): string {
  return `${event.venue}, ${event.city}`;
}
