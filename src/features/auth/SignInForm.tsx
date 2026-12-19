import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';
import { Button, Input, Text } from '@/shared/ui';
import {
  type CodeForm,
  codeSchema,
  type EmailForm,
  emailSchema,
} from './schemas';
import { useSignIn } from './useSignIn';

export function SignInForm() {
  const signIn = useSignIn();

  return signIn.email ? (
    <CodeStep
      email={signIn.email}
      loading={signIn.isVerifying}
      onSubmit={signIn.verify}
      onChangeEmail={signIn.changeEmail}
    />
  ) : (
    <EmailStep loading={signIn.isSending} onSubmit={signIn.sendCode} />
  );
}

interface EmailStepProps {
  loading: boolean;
  onSubmit: (email: string) => void;
}

function EmailStep({ loading, onSubmit }: EmailStepProps) {
  const form = useForm<EmailForm>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: '' },
  });
  // handleSubmit's handler expects a DOM event; React Native's press
  // event doesn't match, so call it without one.
  const submit = () =>
    void form.handleSubmit(({ email }) => onSubmit(email.trim()))();

  return (
    <View className="gap-4">
      <Controller
        control={form.control}
        name="email"
        render={({ field, fieldState }) => (
          <Input
            label="Email"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            placeholder="you@example.com"
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
            returnKeyType="send"
            onSubmitEditing={submit}
          />
        )}
      />
      <Button label="Send code" loading={loading} onPress={submit} />
    </View>
  );
}

interface CodeStepProps {
  email: string;
  loading: boolean;
  onSubmit: (code: string) => void;
  onChangeEmail: () => void;
}

function CodeStep({ email, loading, onSubmit, onChangeEmail }: CodeStepProps) {
  const form = useForm<CodeForm>({
    resolver: zodResolver(codeSchema),
    defaultValues: { code: '' },
  });
  const submit = () => void form.handleSubmit(({ code }) => onSubmit(code))();

  return (
    <View className="gap-4">
      <Text tone="muted">We sent a code to {email}.</Text>
      <Controller
        control={form.control}
        name="code"
        render={({ field, fieldState }) => (
          <Input
            label="Code"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            placeholder="123456"
            keyboardType="number-pad"
            autoComplete="one-time-code"
            textContentType="oneTimeCode"
            maxLength={6}
            autoFocus
            onSubmitEditing={submit}
          />
        )}
      />
      <Button label="Verify" loading={loading} onPress={submit} />
      <Button
        label="Use a different email"
        variant="ghost"
        onPress={onChangeEmail}
      />
    </View>
  );
}
