import { describe, expect, it } from "vitest";
import { searchInsert } from "./solution";

describe("searchInsert", () => {
  it("finds an existing target", () => {
    expect(searchInsert([1, 3, 5, 6], 5)).toBe(2);
  });

  it("returns the insertion point in the middle", () => {
    expect(searchInsert([1, 3, 5, 6], 2)).toBe(1);
  });

  it("returns the end when the target is larger than all elements", () => {
    expect(searchInsert([1, 3, 5, 6], 7)).toBe(4);
  });

  it("returns 0 when the target is smaller than all elements", () => {
    expect(searchInsert([1, 3, 5, 6], 0)).toBe(0);
  });

  it("handles a single-element array", () => {
    expect(searchInsert([1], 1)).toBe(0);
    expect(searchInsert([1], 0)).toBe(0);
    expect(searchInsert([1], 2)).toBe(1);
  });

  it("handles negative values", () => {
    expect(searchInsert([-5, -2, 0, 4], -3)).toBe(1);
    expect(searchInsert([-5, -2, 0, 4], 4)).toBe(3);
  });
});
