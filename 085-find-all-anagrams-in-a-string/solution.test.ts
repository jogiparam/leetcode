import { describe, expect, it } from "vitest";
import { findAnagrams } from "./solution";

describe("findAnagrams", () => {
  it("solves the first example", () => {
    expect(findAnagrams("cbaebabacd", "abc")).toEqual([0, 6]);
  });

  it("solves the second example", () => {
    expect(findAnagrams("abab", "ab")).toEqual([0, 1, 2]);
  });

  it("returns empty when p is longer than s", () => {
    expect(findAnagrams("ab", "abc")).toEqual([]);
  });

  it("returns empty when there is no anagram", () => {
    expect(findAnagrams("aaaa", "b")).toEqual([]);
  });

  it("handles repeated letters in p", () => {
    expect(findAnagrams("baa", "aa")).toEqual([1]);
  });

  it("finds an anagram covering the whole string", () => {
    expect(findAnagrams("listen", "silent")).toEqual([0]);
  });
});
