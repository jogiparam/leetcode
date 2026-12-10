import { describe, expect, it } from "vitest";
import { isPalindrome } from "./solution";

describe("isPalindrome", () => {
  it("accepts the classic phrase with punctuation and mixed case", () => {
    expect(isPalindrome("A man, a plan, a canal: Panama")).toBe(true);
  });

  it("rejects a non-palindrome", () => {
    expect(isPalindrome("race a car")).toBe(false);
  });

  it("treats a string of only spaces as a palindrome", () => {
    expect(isPalindrome(" ")).toBe(true);
  });

  it("is case-insensitive for single characters", () => {
    expect(isPalindrome("0P")).toBe(false);
    expect(isPalindrome("aA")).toBe(true);
  });

  it("accepts a numeric palindrome", () => {
    expect(isPalindrome("12321")).toBe(true);
  });
});
