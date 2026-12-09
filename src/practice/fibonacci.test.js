import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  naiveRecursive,
  dynamicFibonacci,
  bottomUp,
} from "./fibonacci.js";

const cases = [
  { n: 0, expected: 0 },
  { n: 1, expected: 1 },
  { n: 2, expected: 1 },
  { n: 3, expected: 2 },
  { n: 4, expected: 3 },
  { n: 5, expected: 5 },
  { n: 6, expected: 8 },
  { n: 10, expected: 55 },
  { n: 15, expected: 610 },
  { n: 30, expected: 832040 },
];

function describeFibonacci(name, fibonacci) {
  describe(name, () => {
    for (const { n, expected } of cases) {
      it(`returns ${expected} for n = ${n}`, () => {
        assert.equal(fibonacci(n), expected);
      });
    }
  });
}

describeFibonacci("naiveRecursive", naiveRecursive);
describeFibonacci("dynamicFibonacci", dynamicFibonacci);
describeFibonacci("bottomUp", bottomUp);
