/**
 * Parse a URL query string (with or without leading '?') into a plain object.
 *
 * Rules:
 * - Decodes '+' as spaces and percent-encoded UTF-8 sequences via decodeURIComponent.
 * - Repeated keys are collected into an array preserving insertion order.
 * - Keys without '=' map to an empty string "".
 * - Empty or whitespace-only input returns {}.
 */
export function parseQueryString(input) {
  if (!input || typeof input !== "string") {
    return {};
  }
  const trimmed = input.trim().replace(/^\?/, "");
  if (!trimmed) {
    return {};
  }

  const result = {};
  for (const part of trimmed.split("&")) {
    if (!part) continue;
    const eqIdx = part.indexOf("=");
    const rawKey = eqIdx === -1 ? part : part.slice(0, eqIdx);
    const rawVal = eqIdx === -1 ? "" : part.slice(eqIdx + 1);

    // BUG: does not decode '+' as space or percent-encoded characters
    const key = rawKey;
    const val = rawVal;

    // BUG: overwrites repeated keys instead of aggregating into an array
    result[key] = val;
  }
  return result;
}

/**
 * Serialize a plain object into a URL query string (without leading '?').
 */
export function stringifyQuery(params) {
  const parts = [];
  for (const [key, value] of Object.entries(params || {})) {
    if (value === undefined || value === null) continue;
    const encKey = encodeURIComponent(key);
    if (Array.isArray(value)) {
      for (const item of value) {
        parts.push(`${encKey}=${encodeURIComponent(String(item))}`);
      }
    } else {
      parts.push(`${encKey}=${encodeURIComponent(String(value))}`);
    }
  }
  return parts.join("&");
}
