import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { contacts } from "./contacts.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadQueries(filename) {
  const lines = readFileSync(join(__dirname, filename), "utf8").trim().split("\n");
  const n = Number(lines[0]);
  return lines.slice(1, n + 1).map((line) => line.trim().split(/\s+/));
}

function loadExpected(filename) {
  return readFileSync(join(__dirname, filename), "utf8")
    .trim()
    .split("\n")
    .map(Number);
}

describe("contacts", () => {
  it("returns [3, 2, 0] for the problem example", () => {
    const queries = [
      ["add", "ed"],
      ["add", "eddie"],
      ["add", "edward"],
      ["find", "ed"],
      ["add", "edwina"],
      ["find", "edw"],
      ["find", "a"],
    ];

    assert.deepEqual(contacts(queries), [3, 2, 0]);
  });

  it("returns [2, 0] for the HackerRank sample", () => {
    const queries = [
      ["add", "hack"],
      ["add", "hackerrank"],
      ["find", "hac"],
      ["find", "hak"],
    ];

    assert.deepEqual(contacts(queries), [2, 0]);
  });

  it("returns empty array when there are no find operations", () => {
    assert.deepEqual(contacts([["add", "alice"], ["add", "bob"]]), []);
  });

  it("returns [0] when finding before any contacts are added", () => {
    assert.deepEqual(contacts([["find", "ed"]]), [0]);
  });

  it("counts an exact name match as a find hit", () => {
    assert.deepEqual(contacts([["add", "ed"], ["find", "ed"]]), [1]);
  });

  it("does not count contacts that only contain the partial mid-string", () => {
    assert.deepEqual(
      contacts([["add", "edward"], ["add", "fred"], ["find", "ed"]]),
      [1],
    );
  });

  it("returns one count per find in order", () => {
    assert.deepEqual(
      contacts([
        ["add", "a"],
        ["find", "a"],
        ["add", "ab"],
        ["find", "a"],
        ["find", "ab"],
        ["find", "abc"],
      ]),
      [1, 2, 1, 0],
    );
  });

  it("handles a single contact that does not match the prefix", () => {
    assert.deepEqual(contacts([["add", "bob"], ["find", "a"]]), [0]);
  });

  it("matches expected results for input11.txt", { timeout: 300_000 }, () => {
    const queries = loadQueries("input11.txt");
    const expected = loadExpected("output11.txt");

    assert.deepEqual(contacts(queries), expected);
  });
});
