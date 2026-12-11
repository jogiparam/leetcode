import { describe, expect, it } from "vitest";
import { threeSum } from "./solution";

describe("threeSum", () => {
  it("finds the two triplets in the classic example", () => {
    expect(threeSum([-1, 0, 1, 2, -1, -4])).toEqual([
      [-1, -1, 2],
      [-1, 0, 1],
    ]);
  });

  it("returns an empty array when no triplet sums to zero", () => {
    expect(threeSum([0, 1, 1])).toEqual([]);
  });

  it("deduplicates the all-zeroes triplet", () => {
    expect(threeSum([0, 0, 0])).toEqual([[0, 0, 0]]);
  });

  it("handles arrays shorter than three elements", () => {
    expect(threeSum([1, 2])).toEqual([]);
    expect(threeSum([])).toEqual([]);
  });

  it("finds multiple triplets without duplicates", () => {
    expect(threeSum([-2, 0, 1, 1, 2])).toEqual([
      [-2, 0, 2],
      [-2, 1, 1],
    ]);
  });
});
