import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isBalanced } from "./balancedBrackets.js";

describe("isBalanced", () => {
  it("returns true for the sample [()]{}{[()()]()}", () => {
    assert.equal(isBalanced("[()]{}{[()()]()}"), true);
  });

  it("returns false for [(])", () => {
    assert.equal(isBalanced("[(])"), false);
  });

  it("returns true for an empty string", () => {
    assert.equal(isBalanced(""), true);
  });

  it("returns true for simple pairs ()[]{}", () => {
    assert.equal(isBalanced("()[]{}"), true);
  });

  it("returns true for nested brackets ({[]})", () => {
    assert.equal(isBalanced("({[]})"), true);
  });

  it("returns false for a single opening bracket (", () => {
    assert.equal(isBalanced("("), false);
  });

  it("returns false for a single closing bracket )", () => {
    assert.equal(isBalanced(")"), false);
  });

  it("returns false for mismatched types (]", () => {
    assert.equal(isBalanced("(]"), false);
  });

  it("returns false for wrong order )(", () => {
    assert.equal(isBalanced(")("), false);
  });

  it("returns false for incomplete nesting {[()]", () => {
    assert.equal(isBalanced("{[()]"), false);
  });

  it("returns true for deeply nested (((())))", () => {
    assert.equal(isBalanced("(((())))"), true);
  });

  it("returns false for extra closing bracket (()})", () => {
    assert.equal(isBalanced("(()})"), false);
  });
});
