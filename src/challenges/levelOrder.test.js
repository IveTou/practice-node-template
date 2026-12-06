import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { levelOrder, levelOrderFromTree } from "./levelOrder.js";

describe("levelOrder", () => {
  it("returns HackerRank sample [1, 2, 5, 3, 6, 4]", () => {
    assert.equal(levelOrderFromTree([1, 2, 5, 3, 6, 4]), "1 2 5 3 6 4");
  });

  it("returns a single node [15]", () => {
    assert.equal(levelOrderFromTree([15]), "15");
  });

  it("returns empty string for an empty tree", () => {
    assert.equal(levelOrder(null), "");
  });

  it("returns level order for a small balanced tree [2, 1, 3]", () => {
    assert.equal(levelOrderFromTree([2, 1, 3]), "2 1 3");
  });

  it("returns level order for a complete tree [4, 2, 6, 1, 3, 5, 7]", () => {
    assert.equal(levelOrderFromTree([4, 2, 6, 1, 3, 5, 7]), "4 2 6 1 3 5 7");
  });

  it("returns level order for a left-skewed tree [5, 4, 3, 2, 1]", () => {
    assert.equal(levelOrderFromTree([5, 4, 3, 2, 1]), "5 4 3 2 1");
  });

  it("returns level order for a right-skewed tree [1, 2, 3, 4, 5]", () => {
    assert.equal(levelOrderFromTree([1, 2, 3, 4, 5]), "1 2 3 4 5");
  });

  it("visits same-level nodes left-to-right before deeper nodes [5, 3, 7, 1, 9, 0]", () => {
    assert.equal(levelOrderFromTree([5, 3, 7, 1, 9, 0]), "5 3 7 1 9 0");
  });

  it("returns level order for [3, 1, 7, 5, 4]", () => {
    assert.equal(levelOrderFromTree([3, 1, 7, 5, 4]), "3 1 7 5 4");
  });
});
