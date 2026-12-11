import test from "node:test";
import assert from "node:assert/strict";
import { parseQueryString, stringifyQuery } from "../src/queryString.js";

test("decodes plus signs and percent-encoded values", () => {
  const parsed = parseQueryString("?city=Bengaluru+India&q=hello%20world&flag");
  assert.deepEqual(parsed, {
    city: "Bengaluru India",
    q: "hello world",
    flag: "",
  });
});

test("aggregates repeated keys into arrays in order", () => {
  const parsed = parseQueryString("tag=ai&tag=cloud&tag=docker&limit=5");
  assert.deepEqual(parsed, {
    tag: ["ai", "cloud", "docker"],
    limit: "5",
  });
});

test("round-trips query serialization", () => {
  const qs = stringifyQuery({ env: "prod", tag: ["a", "b"] });
  assert.equal(qs, "env=prod&tag=a&tag=b");
});
