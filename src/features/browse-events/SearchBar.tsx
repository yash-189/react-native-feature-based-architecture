import { TextInput, View } from 'react-native';
import { Icon, useColor } from '@/shared/ui';

interface SearchBarProps {
  value: string;
  onChange: (text: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const color = useColor();
  return (
    <View className="min-h-touch flex-row items-center gap-2 rounded-control bg-fill px-4">
      <Icon name="search" size={18} color="text-muted" />
      <TextInput
        accessibilityLabel="Search events"
        accessibilityRole="search"
        value={value}
        onChangeText={onChange}
        placeholder="Search by name, place or type"
        placeholderTextColor={color('text-muted')}
        autoCorrect={false}
        clearButtonMode="while-editing"
        returnKeyType="search"
        className="min-h-touch flex-1 text-body text-text"
      />
    </View>
  );
}
