import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { Card, Text } from '@/shared/ui';
import { formatEventPrice, formatEventWhen, formatEventWhere } from '../format';
import type { Event } from '../types';
import { EventImage } from './EventImage';

interface EventCardProps {
  event: Event;
  onPress: () => void;
  /**
   * A control from a feature (e.g. save). The card can't import features,
   * so the screen passes the control in.
   */
  action?: ReactNode;
}

export function EventCard({ event, onPress, action }: EventCardProps) {
  return (
    <Card>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${event.title}, ${formatEventWhen(event)}`}
        onPress={onPress}
      >
        <EventImage uri={event.imageUrl} />
        <View className="gap-1 p-4">
          <Text variant="caption" tone="primary">
            {formatEventWhen(event)}
          </Text>
          <Text variant="title" numberOfLines={2}>
            {event.title}
          </Text>
          <Text tone="muted" numberOfLines={1}>
            {formatEventWhere(event)}
          </Text>
          <Text variant="label">{formatEventPrice(event)}</Text>
        </View>
      </Pressable>
      {action ? <View className="absolute top-2 right-2">{action}</View> : null}
    </Card>
  );
}
