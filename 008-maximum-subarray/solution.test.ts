import { describe, expect, it } from "vitest";
import { maxSubArray } from "./solution";

describe("maxSubArray", () => {
  it("finds the max subarray in the classic example", () => {
    expect(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])).toBe(6);
  });

  it("returns the single element for a one-element array", () => {
    expect(maxSubArray([1])).toBe(1);
    expect(maxSubArray([-1])).toBe(-1);
  });

  it("takes the whole array when all numbers are positive", () => {
    expect(maxSubArray([5, 4, -1, 7, 8])).toBe(23);
  });

  it("handles an all-negative array by picking the least negative", () => {
    expect(maxSubArray([-3, -2, -5, -1])).toBe(-1);
  });
});
