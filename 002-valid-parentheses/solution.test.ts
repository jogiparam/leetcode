import { describe, expect, it } from "vitest";
import { isValid } from "./solution";

describe("isValid", () => {
  it("accepts a single matched pair", () => {
    expect(isValid("()")).toBe(true);
  });

  it("accepts mixed bracket types in order", () => {
    expect(isValid("()[]{}")).toBe(true);
  });

  it("rejects mismatched bracket types", () => {
    expect(isValid("(]")).toBe(false);
  });

  it("rejects interleaved brackets", () => {
    expect(isValid("([)]")).toBe(false);
  });

  it("accepts nested brackets", () => {
    expect(isValid("{[]}")).toBe(true);
  });

  it("accepts the empty string", () => {
    expect(isValid("")).toBe(true);
  });

  it("rejects an unclosed bracket", () => {
    expect(isValid("(")).toBe(false);
  });
});
