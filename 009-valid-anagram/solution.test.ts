import { describe, expect, it } from "vitest";
import { isAnagram } from "./solution";

describe("isAnagram", () => {
  it("recognises the classic anagram pair", () => {
    expect(isAnagram("anagram", "nagaram")).toBe(true);
  });

  it("rejects strings with different letters", () => {
    expect(isAnagram("rat", "car")).toBe(false);
  });

  it("rejects strings of different lengths", () => {
    expect(isAnagram("a", "ab")).toBe(false);
  });

  it("handles repeated letters and empty strings", () => {
    expect(isAnagram("aabbcc", "abcabc")).toBe(true);
    expect(isAnagram("aab", "abb")).toBe(false);
    expect(isAnagram("", "")).toBe(true);
  });
});
