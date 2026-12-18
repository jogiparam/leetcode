import { describe, expect, it } from "vitest";
import { moveZeroes } from "./solution";

describe("moveZeroes", () => {
  it("solves the first example", () => {
    const nums = [0, 1, 0, 3, 12];
    moveZeroes(nums);
    expect(nums).toEqual([1, 3, 12, 0, 0]);
  });

  it("leaves a single zero alone", () => {
    const nums = [0];
    moveZeroes(nums);
    expect(nums).toEqual([0]);
  });

  it("keeps order when there are no zeroes", () => {
    const nums = [1, 2, 3];
    moveZeroes(nums);
    expect(nums).toEqual([1, 2, 3]);
  });

  it("handles all zeroes", () => {
    const nums = [0, 0, 0];
    moveZeroes(nums);
    expect(nums).toEqual([0, 0, 0]);
  });

  it("keeps negative values in place relative to each other", () => {
    const nums = [-1, 0, -2, 0, 3];
    moveZeroes(nums);
    expect(nums).toEqual([-1, -2, 3, 0, 0]);
  });
});
