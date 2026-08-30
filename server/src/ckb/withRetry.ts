export interface RetryOptions {
  attempts: number;
  baseDelayMs: number;
}

/** Exponential backoff around a flaky RPC call — ccc's client already unions
 *  in fallback endpoints per call, but a call can still fail outright (rate
 *  limit, a bad response mid-rotation); retrying the whole call catches that. */
export async function withRetry<T>(fn: () => Promise<T>, opts: RetryOptions): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i < opts.attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (i < opts.attempts - 1) await new Promise((r) => setTimeout(r, opts.baseDelayMs * 2 ** i));
    }
  }
  throw lastErr;
}
