import { Stack } from 'expo-router';
import { useColor } from '@/shared/ui';

export default function AppLayout() {
  const color = useColor();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerTintColor: color('text'),
        headerStyle: { backgroundColor: color('background') },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: color('background') },
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="events/[id]"
        options={{
          headerShown: true,
          title: '',
          headerBackButtonDisplayMode: 'minimal',
        }}
      />
    </Stack>
  );
}
