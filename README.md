# demo-node-toolkit

> **Intentional Benchmark Repository** for [**Cloud-Native AI Coding Harness**](https://github.com/iahamedalii/CloudNativeAIHarness).  
> A zero-dependency **Node.js 20** utility library using Node's built-in `node:test` runner to demonstrate **multi-language auto-detection (`npm test`)** and **2x Planner Fan-Out** inside air-gapped Docker sandboxes.

## Seeded Problems

| Module | Test Suite | Seeded Defects |
| --- | --- | --- |
| `src/queryString.js` | `test/queryString.test.js` | Does not decode `+` as spaces or percent-encoded URI characters via `decodeURIComponent`, and overwrites repeated keys instead of aggregating them into arrays. |
| `src/retryBackoff.js` | `test/retryBackoff.test.js` | Computes linear backoff (`baseMs * attempt`) instead of exponential (`baseMs * 2 ** (attempt - 1)`) and ignores the `maxDelayMs` cap. |

## Try It in Cloud-Native AI Coding Harness

1. Open **New Task** → **GitHub URL / Sample**.
2. **Repository URL:** `https://github.com/iahamedalii/demo-node-toolkit`
3. **Test Command:** *(leave blank — auto-detects `npm test`)*
4. **Planner Fan-Out:** Enable **`2`** subtasks.
5. **Agent Prompt:**
   ```text
   Fix URI and '+' decoding and repeated-key array aggregation in src/queryString.js, and fix capped exponential backoff in src/retryBackoff.js so npm test passes.
   ```

## Local Baseline Check
```bash
npm test
# Expected baseline: 3 failed, 2 passed (before autonomous agents patch both modules)
```
