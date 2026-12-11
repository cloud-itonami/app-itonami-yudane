// Minimal expect() for the domain tests that were written for vitest.
import assert from "node:assert/strict";

export function expect(actual: unknown) {
  return {
    toBe: (expected: unknown) => assert.strictEqual(actual, expected),
    toEqual: (expected: unknown) => assert.deepStrictEqual(actual, expected),
    toBeDefined: () => assert.notStrictEqual(actual, undefined),
    toBeUndefined: () => assert.strictEqual(actual, undefined),
    toBeTruthy: () => assert.ok(actual),
    toBeGreaterThanOrEqual: (n: number) => assert.ok((actual as number) >= n, `${actual} >= ${n}`),
    toBeLessThanOrEqual: (n: number) => assert.ok((actual as number) <= n, `${actual} <= ${n}`),
  };
}
