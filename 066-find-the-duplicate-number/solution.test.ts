import { describe, expect, it } from "vitest";
import { findDuplicate } from "./solution";

describe("findDuplicate", () => {
  it("solves the first example", () => {
    expect(findDuplicate([1, 3, 4, 2, 2])).toBe(2);
  });

  it("solves the second example", () => {
    expect(findDuplicate([3, 1, 3, 4, 2])).toBe(3);
  });

  it("solves the third example", () => {
    expect(findDuplicate([3, 3, 3, 3, 3])).toBe(3);
  });

  it("handles the smallest input", () => {
    expect(findDuplicate([1, 1])).toBe(1);
  });

  it("finds a duplicate of the maximum value", () => {
    expect(findDuplicate([2, 5, 9, 6, 9, 3, 8, 9, 7, 1])).toBe(9);
  });

  it("does not modify the input array", () => {
    const nums = [1, 3, 4, 2, 2];
    findDuplicate(nums);
    expect(nums).toEqual([1, 3, 4, 2, 2]);
  });
});
