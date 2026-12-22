import { describe, expect, it } from "vitest";
import { firstUniqChar } from "./solution";

describe("firstUniqChar", () => {
  it("solves the first example", () => {
    expect(firstUniqChar("leetcode")).toBe(0);
  });

  it("solves the second example", () => {
    expect(firstUniqChar("loveleetcode")).toBe(2);
  });

  it("returns -1 when every character repeats", () => {
    expect(firstUniqChar("aabb")).toBe(-1);
  });

  it("handles a single character", () => {
    expect(firstUniqChar("z")).toBe(0);
  });

  it("finds a unique character at the end", () => {
    expect(firstUniqChar("aabbc")).toBe(4);
  });

  it("skips repeated characters before the unique one", () => {
    expect(firstUniqChar("abacabad")).toBe(3);
  });
});
