import { describe, expect, it } from "vitest";
import { longestPalindrome } from "./solution";

describe("longestPalindrome", () => {
  it("finds an odd-length palindrome", () => {
    expect(longestPalindrome("babad")).toBe("bab");
  });

  it("finds an even-length palindrome", () => {
    expect(longestPalindrome("cbbd")).toBe("bb");
  });

  it("returns the whole string when it is a palindrome", () => {
    expect(longestPalindrome("racecar")).toBe("racecar");
  });

  it("returns a single character", () => {
    expect(longestPalindrome("a")).toBe("a");
  });

  it("handles all distinct characters", () => {
    expect(longestPalindrome("abcd")).toBe("a");
  });

  it("handles repeated characters", () => {
    expect(longestPalindrome("aaaa")).toBe("aaaa");
  });

  it("finds a palindrome in the middle", () => {
    expect(longestPalindrome("forgeeksskeegfor")).toBe("geeksskeeg");
  });
});
