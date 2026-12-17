import { describe, expect, it } from "vitest";
import { characterReplacement } from "./solution";

describe("characterReplacement", () => {
  it("solves the first example", () => {
    expect(characterReplacement("ABAB", 2)).toBe(4);
  });

  it("solves the second example", () => {
    expect(characterReplacement("AABABBA", 1)).toBe(4);
  });

  it("returns the longest run when k is 0", () => {
    expect(characterReplacement("AAABBC", 0)).toBe(3);
  });

  it("covers the whole string when k is large enough", () => {
    expect(characterReplacement("ABCDE", 4)).toBe(5);
  });

  it("handles a single character", () => {
    expect(characterReplacement("A", 0)).toBe(1);
  });

  it("replaces characters in the middle of a run", () => {
    expect(characterReplacement("ABBB", 1)).toBe(4);
  });
});
