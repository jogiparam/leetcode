import { describe, expect, it } from "vitest";
import { minCostClimbingStairs } from "./solution";

describe("minCostClimbingStairs", () => {
  it("solves the first example", () => {
    expect(minCostClimbingStairs([10, 15, 20])).toBe(15);
  });

  it("solves the second example", () => {
    expect(
      minCostClimbingStairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]),
    ).toBe(6);
  });

  it("handles two steps by taking the cheaper", () => {
    expect(minCostClimbingStairs([5, 2])).toBe(2);
  });

  it("skips an expensive middle step", () => {
    expect(minCostClimbingStairs([1, 100, 1])).toBe(2);
  });

  it("handles zero costs", () => {
    expect(minCostClimbingStairs([0, 0, 0, 0])).toBe(0);
  });

  it("prefers single steps when they are cheaper", () => {
    expect(minCostClimbingStairs([2, 2, 2, 2])).toBe(4);
  });
});
