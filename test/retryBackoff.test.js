import test from "node:test";
import assert from "node:assert/strict";
import { computeBackoffMs, retryAsync } from "../src/retryBackoff.js";

test("computes exponential backoff with cap", () => {
  assert.equal(computeBackoffMs(1, 100, 1000), 100);
  assert.equal(computeBackoffMs(2, 100, 1000), 200);
  assert.equal(computeBackoffMs(3, 100, 1000), 400);
  assert.equal(computeBackoffMs(4, 100, 1000), 800);
  assert.equal(computeBackoffMs(5, 100, 1000), 1000);
});

test("retryAsync succeeds when transient failure recovers", async () => {
  let calls = 0;
  const val = await retryAsync(
    async () => {
      calls += 1;
      if (calls < 3) throw new Error("transient");
      return "ok";
    },
    { maxRetries: 3, baseMs: 2, maxDelayMs: 10 }
  );
  assert.equal(val, "ok");
  assert.equal(calls, 3);
});
