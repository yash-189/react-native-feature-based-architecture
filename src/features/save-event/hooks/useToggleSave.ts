import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Event } from '@/entities/event';
import { errorMessage } from '@/shared/lib/http';
import { queryKeys } from '@/shared/lib/query';
import { toast } from '@/shared/ui';
import { setSaved } from '../api';

interface Toggle {
  event: Event;
  saved: boolean;
}

/**
 * Optimistic: the heart fills at once and rolls back if the server
 * refuses. Offline, the mutation pauses and is sent on reconnect.
 */
export function useToggleSave() {
  const queryClient = useQueryClient();
  const key = queryKeys.events.saved();

  return useMutation({
    mutationFn: ({ event, saved }: Toggle) => setSaved(event.id, saved),
    onMutate: async ({ event, saved }) => {
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<Event[]>(key);
      queryClient.setQueryData<Event[]>(key, (current = []) =>
        saved
          ? [event, ...current.filter((item) => item.id !== event.id)]
          : current.filter((item) => item.id !== event.id),
      );
      return { previous };
    },
    onError: (error, _toggle, context) => {
      queryClient.setQueryData(key, context?.previous);
      toast.error(errorMessage(error));
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: key }),
  });
}
