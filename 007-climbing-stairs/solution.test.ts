import { describe, expect, it } from "vitest";
import { climbStairs } from "./solution";

describe("climbStairs", () => {
  it("returns 1 way for a single step", () => {
    expect(climbStairs(1)).toBe(1);
  });

  it("returns 2 ways for two steps", () => {
    expect(climbStairs(2)).toBe(2);
  });

  it("returns 3 ways for three steps", () => {
    expect(climbStairs(3)).toBe(3);
  });

  it("returns 8 ways for five steps", () => {
    expect(climbStairs(5)).toBe(8);
  });

  it("returns 89 ways for ten steps", () => {
    expect(climbStairs(10)).toBe(89);
  });
});
