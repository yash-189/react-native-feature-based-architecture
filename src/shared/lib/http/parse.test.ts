import { z } from 'zod';
import { captureError } from '../monitoring';
import { ApiError } from './errors';
import { parseResponse } from './parse';

jest.mock('../monitoring', () => ({ captureError: jest.fn() }));

const schema = z.object({ id: z.string() });

describe('parseResponse', () => {
  it('returns valid data', () => {
    expect(parseResponse(schema, { id: 'a' }, 'GET /x')).toEqual({ id: 'a' });
  });

  it('reports a shape change and fails with a user-safe error', () => {
    let thrown: unknown;
    try {
      parseResponse(schema, { id: 42 }, 'GET /x');
    } catch (error) {
      thrown = error;
    }

    expect(thrown).toBeInstanceOf(ApiError);
    expect(thrown).toMatchObject({ code: 'invalid_response' });
    // Not mistaken for "offline", and not retried.
    expect((thrown as ApiError).isNetwork).toBe(false);
    expect((thrown as ApiError).isRetryable).toBe(false);
    expect(captureError).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ endpoint: 'GET /x' }),
    );
  });
});
