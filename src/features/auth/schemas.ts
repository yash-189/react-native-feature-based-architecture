import { z } from 'zod';

export const emailSchema = z.object({
  email: z.email('Enter a valid email address.'),
});

export const codeSchema = z.object({
  code: z.string().regex(/^\d{6}$/, 'Enter the 6-digit code.'),
});

export type EmailForm = z.infer<typeof emailSchema>;
export type CodeForm = z.infer<typeof codeSchema>;
