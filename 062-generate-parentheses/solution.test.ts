import { describe, expect, it } from "vitest";
import { generateParenthesis } from "./solution";

describe("generateParenthesis", () => {
  it("solves n = 3", () => {
    expect(generateParenthesis(3).sort()).toEqual(
      ["((()))", "(()())", "(())()", "()(())", "()()()"].sort(),
    );
  });

  it("solves n = 1", () => {
    expect(generateParenthesis(1)).toEqual(["()"]);
  });

  it("solves n = 2", () => {
    expect(generateParenthesis(2).sort()).toEqual(["(())", "()()"].sort());
  });

  it("returns the Catalan count for n = 4", () => {
    const results = generateParenthesis(4);
    expect(results).toHaveLength(14);
    expect(new Set(results).size).toBe(14);
  });

  it("only returns balanced strings of length 2n", () => {
    for (const s of generateParenthesis(4)) {
      expect(s).toHaveLength(8);
      let balance = 0;
      for (const ch of s) {
        balance += ch === "(" ? 1 : -1;
        expect(balance).toBeGreaterThanOrEqual(0);
      }
      expect(balance).toBe(0);
    }
  });
});
