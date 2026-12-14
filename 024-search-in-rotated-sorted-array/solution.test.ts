import { describe, expect, it } from "vitest";
import { search } from "./solution";

describe("search", () => {
  it("finds the target in the classic example", () => {
    expect(search([4, 5, 6, 7, 0, 1, 2], 0)).toBe(4);
  });

  it("returns -1 when the target is absent", () => {
    expect(search([4, 5, 6, 7, 0, 1, 2], 3)).toBe(-1);
  });

  it("handles a single element", () => {
    expect(search([1], 0)).toBe(-1);
    expect(search([1], 1)).toBe(0);
  });

  it("works on an unrotated array", () => {
    expect(search([1, 2, 3, 4, 5], 5)).toBe(4);
    expect(search([1, 2, 3, 4, 5], 1)).toBe(0);
  });

  it("finds elements on both sides of the pivot", () => {
    const nums = [6, 7, 8, 1, 2, 3, 4, 5];
    expect(search(nums, 7)).toBe(1);
    expect(search(nums, 2)).toBe(4);
    expect(search(nums, 9)).toBe(-1);
  });
});
