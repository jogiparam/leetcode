import { describe, expect, it } from "vitest";
import { isSubsequence } from "./solution";

describe("isSubsequence", () => {
  it("solves the first example", () => {
    expect(isSubsequence("abc", "ahbgdc")).toBe(true);
  });

  it("solves the second example", () => {
    expect(isSubsequence("axc", "ahbgdc")).toBe(false);
  });

  it("treats an empty s as a subsequence", () => {
    expect(isSubsequence("", "abc")).toBe(true);
  });

  it("rejects s longer than t", () => {
    expect(isSubsequence("abcd", "abc")).toBe(false);
  });

  it("requires characters in order", () => {
    expect(isSubsequence("ba", "ab")).toBe(false);
  });

  it("handles repeated characters", () => {
    expect(isSubsequence("aa", "aba")).toBe(true);
    expect(isSubsequence("aaa", "aba")).toBe(false);
  });
});
