// In-memory state for the mock backend. Resets when the app reloads.

/** The code every mock sign-in accepts. */
export const DEMO_CODE = '123456';
/** Short, so the refresh-on-401 path runs during a normal demo session. */
export const ACCESS_TTL_MS = 2 * 60_000;

interface MockUser {
  id: string;
  email: string;
  name: string;
}

export const db = {
  users: new Map<string, MockUser>(),
  refreshTokens: new Map<string, string>(),
  saved: new Map<string, Set<string>>(),
};

export function userForEmail(email: string): MockUser {
  const existing = [...db.users.values()].find((user) => user.email === email);
  if (existing) return existing;
  const user = {
    id: `user-${db.users.size + 1}`,
    email,
    name: email.split('@')[0] ?? email,
  };
  db.users.set(user.id, user);
  return user;
}

export function issueTokens(userId: string) {
  const refreshToken = `refresh.${userId}.${Math.random().toString(36).slice(2)}`;
  db.refreshTokens.set(refreshToken, userId);
  return {
    accessToken: `access.${userId}.${Date.now() + ACCESS_TTL_MS}`,
    refreshToken,
  };
}

/** The signed-in user id from a request, or null if missing or expired. */
export function userFromRequest(request: Request): string | null {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const [kind, userId, expiresAt] = token?.split('.') ?? [];
  if (kind !== 'access' || !userId || Number(expiresAt) < Date.now())
    return null;
  return db.users.has(userId) ? userId : null;
}
