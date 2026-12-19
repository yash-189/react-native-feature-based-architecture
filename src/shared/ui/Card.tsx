import { View, type ViewProps } from 'react-native';
import { cn } from '../lib/utils';

export function Card({ className, ...props }: ViewProps) {
  return (
    <View
      className={cn('overflow-hidden rounded-card bg-surface', className)}
      {...props}
    />
  );
}
