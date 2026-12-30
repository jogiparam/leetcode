import { describe, expect, it } from "vitest";
import { isIsomorphic } from "./solution";

describe("isIsomorphic", () => {
  it("solves the first example", () => {
    expect(isIsomorphic("egg", "add")).toBe(true);
  });

  it("solves the second example", () => {
    expect(isIsomorphic("foo", "bar")).toBe(false);
  });

  it("solves the third example", () => {
    expect(isIsomorphic("paper", "title")).toBe(true);
  });

  it("rejects two characters mapping to the same one", () => {
    expect(isIsomorphic("ab", "aa")).toBe(false);
  });

  it("rejects one character mapping to two", () => {
    expect(isIsomorphic("aa", "ab")).toBe(false);
  });

  it("handles empty strings", () => {
    expect(isIsomorphic("", "")).toBe(true);
  });

  it("handles identical strings", () => {
    expect(isIsomorphic("abc", "abc")).toBe(true);
  });
});
