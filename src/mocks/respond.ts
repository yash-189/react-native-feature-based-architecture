import { HttpResponse } from 'msw';

export function apiError(status: number, code: string, message: string) {
  return HttpResponse.json({ error: { code, message } }, { status });
}

export const unauthorized = () =>
  apiError(401, 'unauthorized', 'Please sign in again.');
