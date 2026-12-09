import { describe, expect, it } from "vitest";
import { twoSum } from "./solution";

describe("twoSum", () => {
  it("finds the pair in the classic example", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });

  it("finds a pair that is not at the start", () => {
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
  });

  it("works when both numbers are equal", () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1]);
  });

  it("throws when no pair adds up to the target", () => {
    expect(() => twoSum([1, 2, 3], 10)).toThrow("No two sum solution");
  });
});
