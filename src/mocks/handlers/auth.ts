import { HttpResponse, http } from 'msw';
import { env } from '@/shared/lib/env';
import {
  DEMO_CODE,
  db,
  issueTokens,
  userForEmail,
  userFromRequest,
} from '../db';
import { apiError, unauthorized } from '../respond';

const api = (path: string) => `${env.apiUrl}${path}`;

export const authHandlers = [
  http.post(api('/auth/code'), () => new HttpResponse(null, { status: 204 })),

  http.post(api('/auth/verify'), async ({ request }) => {
    const { email, code } = (await request.json()) as {
      email: string;
      code: string;
    };
    if (code !== DEMO_CODE) {
      return apiError(
        400,
        'invalid_code',
        `That code is wrong. Use ${DEMO_CODE}.`,
      );
    }
    const user = userForEmail(email);
    return HttpResponse.json({ ...issueTokens(user.id), user });
  }),

  // Rotation: each refresh token works once.
  http.post(api('/auth/refresh'), async ({ request }) => {
    const { refreshToken } = (await request.json()) as { refreshToken: string };
    const userId = db.refreshTokens.get(refreshToken);
    if (!userId) return unauthorized();
    db.refreshTokens.delete(refreshToken);
    return HttpResponse.json(issueTokens(userId));
  }),

  http.post(
    api('/auth/sign-out'),
    () => new HttpResponse(null, { status: 204 }),
  ),

  http.get(api('/me'), ({ request }) => {
    const userId = userFromRequest(request);
    return userId ? HttpResponse.json(db.users.get(userId)) : unauthorized();
  }),
];
