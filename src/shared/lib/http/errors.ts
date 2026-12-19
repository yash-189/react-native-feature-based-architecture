import { isAxiosError } from 'axios';

/** Every failed request becomes one of these, whatever caused it. */
export class ApiError extends Error {
  readonly status: number | null;
  readonly code: string;

  constructor(message: string, status: number | null, code: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }

  /** No response at all: offline, DNS, timeout. */
  get isNetwork(): boolean {
    return this.code === 'network';
  }

  /** Worth trying again: the network or the server failed, not the request. */
  get isRetryable(): boolean {
    return this.isNetwork || (this.status !== null && this.status >= 500);
  }
}

/** Body shape the API uses for errors: `{ "error": { code, message } }`. */
interface ErrorBody {
  error?: { code?: string; message?: string };
}

const FALLBACK = 'Something went wrong. Please try again.';
const OFFLINE = "You're offline. Check your connection and try again.";

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  if (isAxiosError<ErrorBody>(error)) {
    if (!error.response) return new ApiError(OFFLINE, null, 'network');
    const body = error.response.data?.error;
    return new ApiError(
      body?.message ?? FALLBACK,
      error.response.status,
      body?.code ?? `http_${error.response.status}`,
    );
  }
  return new ApiError(FALLBACK, null, 'unknown');
}

/** A message safe to show the user for any thrown value. */
export function errorMessage(error: unknown): string {
  return error instanceof ApiError ? error.message : FALLBACK;
}
