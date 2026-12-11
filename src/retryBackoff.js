/**
 * Compute capped exponential backoff delay in milliseconds.
 *
 * Rules:
 * - attempt is 1-indexed (attempt 1 -> baseMs, attempt 2 -> baseMs * 2, attempt 3 -> baseMs * 4, ...).
 * - Delay must never exceed maxDelayMs.
 * - Throws RangeError if attempt < 1, baseMs <= 0, or maxDelayMs < baseMs.
 */
export function computeBackoffMs(attempt, baseMs = 100, maxDelayMs = 5000) {
  if (attempt < 1 || baseMs <= 0 || maxDelayMs < baseMs) {
    throw new RangeError("Invalid backoff parameters");
  }
  // BUG: uses linear multiplication instead of exponential (2 ** (attempt - 1)) and ignores maxDelayMs
  return baseMs * attempt;
}

/**
 * Retry an async function up to `maxRetries` additional times on rejection.
 */
export async function retryAsync(fn, { maxRetries = 2, baseMs = 5, maxDelayMs = 50 } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= maxRetries + 1; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      lastError = err;
      if (attempt <= maxRetries) {
        const delay = computeBackoffMs(attempt, baseMs, maxDelayMs);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }
  throw lastError;
}
