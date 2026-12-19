import { AxiosError, AxiosHeaders } from 'axios';
import { ApiError, errorMessage, toApiError } from './errors';

function axiosError(status?: number, data?: unknown) {
  const config = { headers: new AxiosHeaders() };
  return new AxiosError(
    'failed',
    undefined,
    config,
    undefined,
    status === undefined
      ? undefined
      : { status, data, statusText: '', headers: {}, config },
  );
}

describe('toApiError', () => {
  it('treats a missing response as a network error', () => {
    const error = toApiError(axiosError());
    expect(error.isNetwork).toBe(true);
    expect(error.code).toBe('network');
  });

  it("uses the API's own code and message", () => {
    const error = toApiError(
      axiosError(409, { error: { code: 'taken', message: 'Already saved' } }),
    );
    expect(error).toMatchObject({ status: 409, code: 'taken' });
    expect(error.message).toBe('Already saved');
  });

  it('falls back when the body has no error', () => {
    expect(toApiError(axiosError(500)).code).toBe('http_500');
  });

  it('retries only network and server faults', () => {
    expect(toApiError(axiosError()).isRetryable).toBe(true);
    expect(toApiError(axiosError(503)).isRetryable).toBe(true);
    expect(toApiError(axiosError(404)).isRetryable).toBe(false);
  });

  it('never shows a raw error to the user', () => {
    expect(errorMessage(new TypeError('x is undefined'))).not.toContain('x');
    expect(errorMessage(new ApiError('Nope', 400, 'bad'))).toBe('Nope');
  });
});
