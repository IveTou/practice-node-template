import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { runningMedian } from "./runningMedian.js";

describe("runningMedian", () => {
  it("returns the HackerRank sample medians", () => {
    assert.deepEqual(
      runningMedian([12, 4, 5, 3, 8, 7]),
      [12.0, 8.0, 5.0, 4.5, 5.0, 6.0],
    );
  });

  it("returns an empty array for an empty input", () => {
    assert.deepEqual(runningMedian([]), []);
  });

  it.only("returns the single value for a one-element list", () => {
    assert.deepEqual(runningMedian([5]), [5.0]);
  });

  it("averages the two middle values for even-sized prefixes", () => {
    assert.deepEqual(runningMedian([1, 2]), [1.0, 1.5]);
  });

  it("uses the middle value for odd-sized prefixes", () => {
    assert.deepEqual(runningMedian([1, 2, 3]), [1.0, 1.5, 2.0]);
  });

  it("handles a sorted ascending stream", () => {
    assert.deepEqual(
      runningMedian([1, 2, 3, 4, 5]),
      [1.0, 1.5, 2.0, 2.5, 3.0],
    );
  });

  it("handles a sorted descending stream", () => {
    assert.deepEqual(
      runningMedian([5, 4, 3, 2, 1]),
      [5.0, 4.5, 4.0, 3.5, 3.0],
    );
  });

  it("handles duplicate values", () => {
    assert.deepEqual(
      runningMedian([2, 2, 2, 2]),
      [2.0, 2.0, 2.0, 2.0],
    );
  });

  it.only("handles negatives and zeros", () => {
    assert.deepEqual(
      runningMedian([0, -1, 1, -2, 2]),//[-2, -1, 0, 1]
      [0.0, -0.5, 0.0, -0.5, 0.0],
    );
  });
});
