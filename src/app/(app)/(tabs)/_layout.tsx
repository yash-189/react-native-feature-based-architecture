import { Tabs } from 'expo-router';
import { Icon, type IconName, useColor } from '@/shared/ui';

// Tab order, titles and icons in one list.
const TABS: { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: 'Discover', icon: 'discover' },
  { name: 'saved', title: 'Saved', icon: 'heart' },
  { name: 'settings', title: 'Settings', icon: 'settings' },
];

export default function TabsLayout() {
  const color = useColor();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: color('primary'),
        tabBarInactiveTintColor: color('text-muted'),
        tabBarStyle: {
          backgroundColor: color('background'),
          borderTopColor: color('border'),
        },
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => (
              <Icon
                name={tab.icon}
                color={focused ? 'primary' : 'text-muted'}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
