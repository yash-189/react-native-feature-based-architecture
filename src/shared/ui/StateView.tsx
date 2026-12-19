import { View } from 'react-native';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

interface StateViewProps {
  icon: IconName;
  title: string;
  message?: string;
  action?: { label: string; onPress: () => void };
}

function StateView({ icon, title, message, action }: StateViewProps) {
  return (
    <View className="flex-1 items-center justify-center gap-3 px-gutter py-12">
      <Icon name={icon} size={40} color="text-muted" />
      <Text variant="title" className="text-center">
        {title}
      </Text>
      {message ? (
        <Text tone="muted" className="text-center">
          {message}
        </Text>
      ) : null}
      {action ? (
        <Button
          label={action.label}
          variant="secondary"
          onPress={action.onPress}
          className="mt-2"
        />
      ) : null}
    </View>
  );
}

export function EmptyState(
  props: Omit<StateViewProps, 'icon'> & { icon?: IconName },
) {
  return <StateView icon="empty" {...props} />;
}

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <StateView
      icon="error"
      title="Couldn't load this"
      message={message}
      action={onRetry ? { label: 'Try again', onPress: onRetry } : undefined}
    />
  );
}
