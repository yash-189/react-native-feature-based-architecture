import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
} from 'react-native';
import { cn } from '../lib/utils';
import { Text } from './Text';
import { useColor } from './useColor';

const VARIANTS = {
  primary: { box: 'bg-primary', text: 'onPrimary', spinner: 'primary-on' },
  secondary: { box: 'bg-fill', text: 'default', spinner: 'text' },
  ghost: { box: 'bg-transparent', text: 'primary', spinner: 'primary' },
} as const;

interface ButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: keyof typeof VARIANTS;
  loading?: boolean;
  className?: string;
}

export function Button({
  label,
  variant = 'primary',
  loading = false,
  disabled,
  className,
  ...props
}: ButtonProps) {
  const color = useColor();
  const style = VARIANTS[variant];
  const inactive = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      className={cn(
        'min-h-touch flex-row items-center justify-center rounded-control px-5',
        style.box,
        inactive && 'opacity-50',
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={color(style.spinner)} />
      ) : (
        <Text variant="label" tone={style.text}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}
