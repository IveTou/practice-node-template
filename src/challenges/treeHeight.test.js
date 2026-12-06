import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { heightFromValues, treeHeight } from "./treeHeight.js";

describe("treeHeight", () => {
  it("returns 3 for [3, 5, 2, 1, 4, 6, 7]", () => {
    assert.equal(Number(heightFromValues([3, 5, 2, 1, 4, 6, 7])), 3);
  });

  it("returns 0 for a single node [15]", () => {
    assert.equal(Number(heightFromValues([15])), 0);
  });

  it("returns 3 for [3, 1, 7, 5, 4]", () => {
    assert.equal(Number(heightFromValues([3, 1, 7, 5, 4])), 3);
  });

  it("returns 0 for an empty tree", () => {
    assert.equal(Number(treeHeight(null)), 0);
  });

  it("returns 1 for a root with one child [1, 2]", () => {
    assert.equal(Number(heightFromValues([1, 2])), 1);
  });

  it("returns 1 for a small balanced tree [2, 1, 3]", () => {
    assert.equal(Number(heightFromValues([2, 1, 3])), 1);
  });

  it("returns height of a left-skewed tree [5, 4, 3, 2, 1]", () => {
    assert.equal(Number(heightFromValues([5, 4, 3, 2, 1])), 4);
  });

  it("returns height of a right-skewed tree [1, 2, 3, 4, 5]", () => {
    assert.equal(Number(heightFromValues([1, 2, 3, 4, 5])), 4);
  });

  it("returns 2 for [4, 2, 6, 1, 3, 5, 7]", () => {
    assert.equal(Number(heightFromValues([4, 2, 6, 1, 3, 5, 7])), 2);
  });
});
