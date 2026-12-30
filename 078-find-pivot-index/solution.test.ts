import { describe, expect, it } from "vitest";
import { pivotIndex } from "./solution";

describe("pivotIndex", () => {
  it("solves the first example", () => {
    expect(pivotIndex([1, 7, 3, 6, 5, 6])).toBe(3);
  });

  it("returns -1 when no pivot exists", () => {
    expect(pivotIndex([1, 2, 3])).toBe(-1);
  });

  it("finds a pivot at the first index", () => {
    expect(pivotIndex([2, 1, -1])).toBe(0);
  });

  it("handles a single element", () => {
    expect(pivotIndex([5])).toBe(0);
  });

  it("returns the leftmost pivot", () => {
    expect(pivotIndex([0, 0, 0])).toBe(0);
  });

  it("handles negative values", () => {
    expect(pivotIndex([-1, -1, -1, 0, 1, 1])).toBe(0);
  });
});
