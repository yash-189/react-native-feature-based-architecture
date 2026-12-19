import type { z } from 'zod';
import { captureError } from '../monitoring';
import { ApiError } from './errors';

/**
 * Validates a response body. A mismatch means the server changed shape:
 * the user gets a generic error, and Sentry gets the endpoint and the
 * exact fields that broke, so the change is visible the day it ships.
 */
export function parseResponse<T extends z.ZodType>(
  schema: T,
  data: unknown,
  endpoint: string,
): z.infer<T> {
  const result = schema.safeParse(data);
  if (result.success) return result.data;

  captureError(result.error, { endpoint, issues: result.error.issues });
  throw new ApiError(
    'Something went wrong. Please try again.',
    null,
    'invalid_response',
  );
}
