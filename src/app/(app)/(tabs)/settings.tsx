import { View } from 'react-native';
import { signOut, useSession } from '@/entities/session';
import { type ThemeMode, useUIStore } from '@/shared/store/ui.store';
import { Button, Card, Screen, SegmentedControl, Text } from '@/shared/ui';

const THEME_OPTIONS = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
] as const satisfies readonly { value: ThemeMode; label: string }[];

export default function SettingsScreen() {
  const { user } = useSession();
  const themeMode = useUIStore((state) => state.themeMode);
  const setThemeMode = useUIStore((state) => state.setThemeMode);

  return (
    <Screen className="gap-6 pt-2">
      <Text variant="headline">Settings</Text>

      <Card className="gap-1 p-4">
        <Text variant="title">{user?.name}</Text>
        <Text tone="muted">{user?.email}</Text>
      </Card>

      <View className="gap-2">
        <Text variant="label">Appearance</Text>
        <SegmentedControl
          label="Appearance"
          options={THEME_OPTIONS}
          value={themeMode}
          onChange={setThemeMode}
        />
      </View>

      <Button
        label="Sign out"
        variant="secondary"
        onPress={() => void signOut()}
      />
    </Screen>
  );
}
