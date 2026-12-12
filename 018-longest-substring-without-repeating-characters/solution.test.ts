import { describe, expect, it } from "vitest";
import { lengthOfLongestSubstring } from "./solution";

describe("lengthOfLongestSubstring", () => {
  it("handles the classic example", () => {
    expect(lengthOfLongestSubstring("abcabcbb")).toBe(3);
  });

  it("returns 1 when every character repeats", () => {
    expect(lengthOfLongestSubstring("bbbbb")).toBe(1);
  });

  it("finds a window that starts mid-string", () => {
    expect(lengthOfLongestSubstring("pwwkew")).toBe(3);
  });

  it("handles empty and single-character strings", () => {
    expect(lengthOfLongestSubstring("")).toBe(0);
    expect(lengthOfLongestSubstring("a")).toBe(1);
  });

  it("returns the full length when all characters are distinct", () => {
    expect(lengthOfLongestSubstring("abcdef")).toBe(6);
  });

  it("does not jump past a repeat that is already outside the window", () => {
    expect(lengthOfLongestSubstring("abba")).toBe(2);
    expect(lengthOfLongestSubstring("tmmzuxt")).toBe(5);
  });
});
