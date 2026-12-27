import { describe, expect, it } from "vitest";
import { longestPalindrome } from "./solution";

describe("longestPalindrome", () => {
  it("solves the first example", () => {
    expect(longestPalindrome("abccccdd")).toBe(7);
  });

  it("solves the second example", () => {
    expect(longestPalindrome("a")).toBe(1);
  });

  it("is case sensitive", () => {
    expect(longestPalindrome("Aa")).toBe(1);
  });

  it("uses every character when all counts are even", () => {
    expect(longestPalindrome("aabbcc")).toBe(6);
  });

  it("adds only one center character", () => {
    expect(longestPalindrome("abc")).toBe(1);
  });
});
