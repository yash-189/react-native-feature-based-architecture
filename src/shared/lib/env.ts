import Constants from 'expo-constants';
import { z } from 'zod';

// EXPO_PUBLIC_* values are compiled into the app binary and readable by
// anyone who has it. Only public values belong here; secrets stay on the
// server. Each is read by its full name: Expo inlines only static access.
const schema = z.object({
  apiUrl: z.url(),
  apiMocking: z.enum(['enabled', 'disabled']).default('disabled'),
  sentryDsn: z.url().optional(),
  variant: z
    .enum(['development', 'preview', 'production'])
    .default('development'),
});

const parsed = schema.safeParse({
  apiUrl: process.env.EXPO_PUBLIC_API_URL,
  apiMocking: process.env.EXPO_PUBLIC_API_MOCKING || undefined,
  sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DSN || undefined,
  variant: Constants.expoConfig?.extra?.variant,
});

if (!parsed.success) {
  throw new Error(
    `Invalid environment. Copy .env.example to .env and fill it in.\n${z.prettifyError(parsed.error)}`,
  );
}

export const env = parsed.data;
