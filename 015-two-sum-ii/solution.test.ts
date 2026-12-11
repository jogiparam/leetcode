import { describe, expect, it } from "vitest";
import { twoSum } from "./solution";

describe("twoSum", () => {
  it("finds the pair in the classic example", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([1, 2]);
  });

  it("finds the pair at the ends of a short array", () => {
    expect(twoSum([2, 3, 4], 6)).toEqual([1, 3]);
  });

  it("handles negative numbers", () => {
    expect(twoSum([-1, 0], -1)).toEqual([1, 2]);
  });

  it("handles duplicate values", () => {
    expect(twoSum([1, 2, 2, 4], 4)).toEqual([2, 3]);
  });

  it("finds a pair of equal neighbours", () => {
    expect(twoSum([1, 2, 3, 4, 4, 9, 56, 90], 8)).toEqual([4, 5]);
  });
});
