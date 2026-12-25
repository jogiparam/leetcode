import { describe, expect, it } from "vitest";
import { removeDuplicates } from "./solution";

describe("removeDuplicates", () => {
  it("solves the first example", () => {
    const nums = [1, 1, 2];
    const k = removeDuplicates(nums);
    expect(k).toBe(2);
    expect(nums.slice(0, k)).toEqual([1, 2]);
  });

  it("solves the second example", () => {
    const nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
    const k = removeDuplicates(nums);
    expect(k).toBe(5);
    expect(nums.slice(0, k)).toEqual([0, 1, 2, 3, 4]);
  });

  it("handles a single element", () => {
    const nums = [7];
    expect(removeDuplicates(nums)).toBe(1);
    expect(nums).toEqual([7]);
  });

  it("collapses an all-duplicate array to one", () => {
    const nums = [3, 3, 3, 3];
    const k = removeDuplicates(nums);
    expect(k).toBe(1);
    expect(nums.slice(0, k)).toEqual([3]);
  });

  it("leaves an already-unique array unchanged", () => {
    const nums = [-2, -1, 0, 5, 9];
    const k = removeDuplicates(nums);
    expect(k).toBe(5);
    expect(nums).toEqual([-2, -1, 0, 5, 9]);
  });
});
