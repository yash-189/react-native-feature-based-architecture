// Real HTTP calls; in development the mock server (src/mocks) answers them.
import { z } from 'zod';
import { http, parseResponse, setTokens } from '@/shared/lib/http';
import { userSchema } from './types';

const signInResponse = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  user: userSchema,
});

export async function requestCode(email: string): Promise<void> {
  await http.post('/auth/code', { email });
}

export async function verifyCode(email: string, code: string) {
  const { data } = await http.post('/auth/verify', { email, code });
  const { user, ...tokens } = parseResponse(
    signInResponse,
    data,
    'POST /auth/verify',
  );
  await setTokens(tokens);
  return user;
}

export async function fetchMe() {
  const { data } = await http.get('/me');
  return parseResponse(userSchema, data, 'GET /me');
}

export async function revokeSession(): Promise<void> {
  await http.post('/auth/sign-out');
}
