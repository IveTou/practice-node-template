import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { add, greet } from "./utils.ts";

describe("add", () => {
  it("soma dois números", () => {
    assert.equal(add(2, 3), 5);
  });

  it("aceita números negativos", () => {
    assert.equal(add(-1, 4), 3);
  });
});

describe("greet", () => {
  it("retorna a saudação com o nome", () => {
    assert.equal(greet("John"), "Hello, John!");
  });
});
