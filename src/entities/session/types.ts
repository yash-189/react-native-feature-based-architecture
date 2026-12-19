import { z } from 'zod';

export const userSchema = z.object({
  id: z.string(),
  email: z.email(),
  name: z.string(),
});

export type User = z.infer<typeof userSchema>;

export type SessionStatus = 'hydrating' | 'signedIn' | 'signedOut';
