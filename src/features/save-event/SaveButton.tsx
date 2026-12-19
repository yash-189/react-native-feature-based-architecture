import { Pressable } from 'react-native';
import type { Event } from '@/entities/event';
import { Icon } from '@/shared/ui';
import { useIsSaved } from './hooks/useSavedEvents';
import { useToggleSave } from './hooks/useToggleSave';

export function SaveButton({ event }: { event: Event }) {
  const saved = useIsSaved(event.id);
  const toggle = useToggleSave();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        saved ? `Unsave ${event.title}` : `Save ${event.title}`
      }
      accessibilityState={{ selected: saved }}
      hitSlop={8}
      onPress={() => toggle.mutate({ event, saved: !saved })}
      className="min-h-touch min-w-touch items-center justify-center rounded-control bg-background"
    >
      <Icon name="heart" color={saved ? 'error' : 'text'} filled={saved} />
    </Pressable>
  );
}
