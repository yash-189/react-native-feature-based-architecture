import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { requestCode, startSession, verifyCode } from '@/entities/session';
import { errorMessage } from '@/shared/lib/http';
import { toast } from '@/shared/ui';

/** Two steps: send a code to the email, then verify it. Signing in
 *  flips the session, and the root layout's guard moves to the app. */
export function useSignIn() {
  const [email, setEmail] = useState<string | null>(null);

  const sendCode = useMutation({
    mutationFn: requestCode,
    onSuccess: (_, sentTo) => setEmail(sentTo),
    onError: (error) => toast.error(errorMessage(error)),
  });

  const verify = useMutation({
    mutationFn: (code: string) => verifyCode(email ?? '', code),
    onSuccess: startSession,
    onError: (error) => toast.error(errorMessage(error)),
  });

  return {
    email,
    sendCode: sendCode.mutate,
    isSending: sendCode.isPending,
    verify: verify.mutate,
    isVerifying: verify.isPending,
    changeEmail: () => setEmail(null),
  };
}
