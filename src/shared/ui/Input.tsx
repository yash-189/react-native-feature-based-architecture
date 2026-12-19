import { TextInput, type TextInputProps, View } from 'react-native';
import { cn } from '../lib/utils';
import { Text } from './Text';
import { useColor } from './useColor';

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
}

export function Input({ label, error, className, ...props }: InputProps) {
  const color = useColor();
  return (
    <View className="gap-1">
      <Text variant="label">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={color('text-muted')}
        className={cn(
          'min-h-touch rounded-field border bg-surface px-4 text-body text-text',
          error ? 'border-error' : 'border-border',
          className,
        )}
        {...props}
      />
      {error ? (
        <Text variant="caption" tone="error" accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
}
