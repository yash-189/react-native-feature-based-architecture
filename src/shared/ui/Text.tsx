import { Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { cn } from '../lib/utils';
import type { TextVariant } from '../theme';

const TONES = {
  default: 'text-text',
  muted: 'text-text-muted',
  primary: 'text-primary',
  onPrimary: 'text-primary-on',
  error: 'text-error',
} as const;

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  tone?: keyof typeof TONES;
}

export function Text({
  variant = 'body',
  tone = 'default',
  className,
  ...props
}: TextProps) {
  return (
    <RNText
      className={cn(`text-${variant}`, TONES[tone], className)}
      {...props}
    />
  );
}
