import { View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { SignInForm } from '@/features/auth';
import { Screen, Text } from '@/shared/ui';

const FILL = { flex: 1 } as const;

export default function SignInScreen() {
  return (
    <Screen>
      <KeyboardAvoidingView behavior="padding" style={FILL}>
        <View className="flex-1 justify-center gap-8">
          <View className="gap-2">
            <Text variant="display">Welcome</Text>
            <Text tone="muted">
              Sign in with your email. No password needed.
            </Text>
          </View>
          <SignInForm />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
