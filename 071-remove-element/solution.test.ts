import { describe, expect, it } from "vitest";
import { removeElement } from "./solution";

describe("removeElement", () => {
  it("solves the first example", () => {
    const nums = [3, 2, 2, 3];
    const k = removeElement(nums, 3);
    expect(k).toBe(2);
    expect(nums.slice(0, k)).toEqual([2, 2]);
  });

  it("solves the second example", () => {
    const nums = [0, 1, 2, 2, 3, 0, 4, 2];
    const k = removeElement(nums, 2);
    expect(k).toBe(5);
    expect(nums.slice(0, k)).toEqual([0, 1, 3, 0, 4]);
  });

  it("returns zero when everything is removed", () => {
    expect(removeElement([1, 1, 1], 1)).toBe(0);
  });

  it("keeps everything when val is absent", () => {
    const nums = [4, 5];
    expect(removeElement(nums, 9)).toBe(2);
    expect(nums).toEqual([4, 5]);
  });

  it("handles an empty array", () => {
    expect(removeElement([], 1)).toBe(0);
  });
});
