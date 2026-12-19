import { HttpResponse, http as mock } from 'msw';
import { server } from '@/mocks/server';
import { http } from './client';
import {
  clearTokens,
  getAccessToken,
  onSessionExpired,
  setTokens,
} from './tokens';

const API = 'https://api.test';

/** A protected endpoint that accepts only the given token. */
function protectedRoute(validToken: string) {
  return mock.get(`${API}/protected`, ({ request }) =>
    request.headers.get('Authorization') === `Bearer ${validToken}`
      ? HttpResponse.json({ ok: true })
      : HttpResponse.json({}, { status: 401 }),
  );
}

beforeEach(async () => {
  await clearTokens();
  await setTokens({ accessToken: 'stale', refreshToken: 'refresh-1' });
});

describe('access token refresh', () => {
  it('refreshes once for many concurrent 401s, then retries each', async () => {
    let refreshCalls = 0;
    server.use(
      protectedRoute('fresh'),
      mock.post(`${API}/auth/refresh`, () => {
        refreshCalls += 1;
        return HttpResponse.json({
          accessToken: 'fresh',
          refreshToken: 'refresh-2',
        });
      }),
    );

    const results = await Promise.all(
      Array.from({ length: 10 }, () => http.get('/protected')),
    );

    expect(refreshCalls).toBe(1);
    expect(results.every((response) => response.data.ok)).toBe(true);
    expect(getAccessToken()).toBe('fresh');
  });

  it('ends the session when the refresh token is refused', async () => {
    const expired = jest.fn();
    const unsubscribe = onSessionExpired(expired);
    server.use(
      protectedRoute('fresh'),
      mock.post(`${API}/auth/refresh`, () =>
        HttpResponse.json({}, { status: 401 }),
      ),
    );

    await expect(http.get('/protected')).rejects.toMatchObject({
      code: 'session_expired',
    });
    expect(expired).toHaveBeenCalledTimes(1);
    expect(getAccessToken()).toBeNull();
    unsubscribe();
  });

  it("doesn't refresh on a 401 from sign-in itself", async () => {
    let refreshCalls = 0;
    server.use(
      mock.post(`${API}/auth/verify`, () =>
        HttpResponse.json(
          { error: { code: 'invalid_code', message: 'That code is wrong.' } },
          { status: 401 },
        ),
      ),
      mock.post(`${API}/auth/refresh`, () => {
        refreshCalls += 1;
        return HttpResponse.json({});
      }),
    );

    await expect(http.post('/auth/verify', {})).rejects.toMatchObject({
      code: 'invalid_code',
      message: 'That code is wrong.',
    });
    expect(refreshCalls).toBe(0);
  });

  it('keeps the session when the refresh fails offline', async () => {
    const expired = jest.fn();
    const unsubscribe = onSessionExpired(expired);
    server.use(
      protectedRoute('fresh'),
      mock.post(`${API}/auth/refresh`, () => HttpResponse.error()),
    );

    await expect(http.get('/protected')).rejects.toMatchObject({
      code: 'network',
    });
    expect(expired).not.toHaveBeenCalled();
    unsubscribe();
  });
});
