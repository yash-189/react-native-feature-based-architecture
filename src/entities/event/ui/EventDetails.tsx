import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Icon, Text } from '@/shared/ui';
import { formatEventPrice, formatEventWhen, formatEventWhere } from '../format';
import type { Event } from '../types';
import { EventImage } from './EventImage';

interface EventDetailsProps {
  event: Event;
  action?: ReactNode;
}

export function EventDetails({ event, action }: EventDetailsProps) {
  return (
    <View className="gap-5">
      <EventImage uri={event.imageUrl} className="rounded-card" />
      <View className="flex-row items-start justify-between gap-3">
        <View className="flex-1 gap-1">
          <Text variant="caption" tone="primary">
            {event.category}
          </Text>
          <Text variant="headline">{event.title}</Text>
        </View>
        {action}
      </View>
      <View className="gap-3">
        <Fact icon="calendar" text={formatEventWhen(event)} />
        <Fact icon="location" text={formatEventWhere(event)} />
      </View>
      <Text variant="title">{formatEventPrice(event)}</Text>
      <Text>{event.description}</Text>
    </View>
  );
}

function Fact({ icon, text }: { icon: 'calendar' | 'location'; text: string }) {
  return (
    <View className="flex-row items-center gap-2">
      <Icon name={icon} size={18} color="text-muted" />
      <Text tone="muted">{text}</Text>
    </View>
  );
}
