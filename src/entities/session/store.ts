import { create } from 'zustand';
import type { SessionStatus, User } from './types';

interface SessionState {
  user: User | null;
  status: SessionStatus;
}

// Who is signed in, nothing more. Tokens never enter app state: they stay
// in shared/lib/http (memory) and shared/lib/secure (Keychain/Keystore).
export const useSessionStore = create<SessionState>()(() => ({
  user: null,
  status: 'hydrating',
}));

export function useSession() {
  const user = useSessionStore((state) => state.user);
  const status = useSessionStore((state) => state.status);
  return {
    user,
    isHydrating: status === 'hydrating',
    isSignedIn: status === 'signedIn',
  };
}
