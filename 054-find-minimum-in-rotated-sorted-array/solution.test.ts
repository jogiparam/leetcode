import { describe, expect, it } from "vitest";
import { findMin } from "./solution";

describe("findMin", () => {
  it("solves the first example", () => {
    expect(findMin([3, 4, 5, 1, 2])).toBe(1);
  });

  it("solves the second example", () => {
    expect(findMin([4, 5, 6, 7, 0, 1, 2])).toBe(0);
  });

  it("handles an unrotated array", () => {
    expect(findMin([11, 13, 15, 17])).toBe(11);
  });

  it("handles a single element", () => {
    expect(findMin([1])).toBe(1);
  });

  it("handles two elements rotated", () => {
    expect(findMin([2, 1])).toBe(1);
  });

  it("handles negative values", () => {
    expect(findMin([-1, -2, -3])).toBe(-3);
  });
});
