import { describe, expect, it } from "vitest";
import { wordBreak } from "./solution";

describe("wordBreak", () => {
  it("solves the first example", () => {
    expect(wordBreak("leetcode", ["leet", "code"])).toBe(true);
  });

  it("solves the second example, reusing a word", () => {
    expect(wordBreak("applepenapple", ["apple", "pen"])).toBe(true);
  });

  it("solves the third example", () => {
    expect(
      wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"]),
    ).toBe(false);
  });

  it("handles a single-character string in the dictionary", () => {
    expect(wordBreak("a", ["a"])).toBe(true);
  });

  it("rejects when a middle segment is missing", () => {
    expect(wordBreak("aaaaaaa", ["aaaa", "aaa"])).toBe(true);
    expect(wordBreak("aaaaaaab", ["aaaa", "aaa"])).toBe(false);
  });

  it("does not require using every dictionary word", () => {
    expect(wordBreak("cars", ["car", "ca", "rs"])).toBe(true);
  });

  it("handles repeated prefixes without exponential blowup", () => {
    const s = "a".repeat(30) + "b";
    expect(wordBreak(s, ["a", "aa", "aaa", "aaaa", "aaaaa"])).toBe(false);
  });
});
