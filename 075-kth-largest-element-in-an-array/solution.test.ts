import { describe, expect, it } from "vitest";
import { findKthLargest } from "./solution";

describe("findKthLargest", () => {
  it("solves the first example", () => {
    expect(findKthLargest([3, 2, 1, 5, 6, 4], 2)).toBe(5);
  });

  it("solves the second example", () => {
    expect(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)).toBe(4);
  });

  it("finds the largest with k = 1", () => {
    expect(findKthLargest([7, -1, 7, 0], 1)).toBe(7);
  });

  it("finds the smallest with k = length", () => {
    expect(findKthLargest([7, -1, 7, 0], 4)).toBe(-1);
  });

  it("handles a single element", () => {
    expect(findKthLargest([42], 1)).toBe(42);
  });

  it("handles all equal elements", () => {
    expect(findKthLargest([5, 5, 5, 5], 3)).toBe(5);
  });
});
