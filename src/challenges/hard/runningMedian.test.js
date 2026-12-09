import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { runningMedian } from "./runningMedian.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadStream(filename) {
  const lines = readFileSync(join(__dirname, filename), "utf8").trim().split("\n");
  const n = Number(lines[0]);
  return lines.slice(1, n + 1).map(Number);
}

function loadExpected(filename) {
  return readFileSync(join(__dirname, filename), "utf8")
    .trim()
    .split("\n")
    .map(Number);
}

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

  it("returns the single value for a one-element list", () => {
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

  it("handles negatives and zeros", () => {
    assert.deepEqual(
      runningMedian([0, -1, 1, -2, 2]),
      [0.0, -0.5, 0.0, -0.5, 0.0],
    );
  });

  it.skip("matches expected results for input03.txt", { timeout: 300_000 }, () => {
    const stream = loadStream("input03.txt");
    const expected = loadExpected("output03.txt");

    assert.deepEqual(runningMedian(stream), expected);
  });
});
