import { describe, expect, it } from "vitest";
import { sortColors } from "./solution";

describe("sortColors", () => {
  it("solves the first example", () => {
    const nums = [2, 0, 2, 1, 1, 0];
    sortColors(nums);
    expect(nums).toEqual([0, 0, 1, 1, 2, 2]);
  });

  it("solves the second example", () => {
    const nums = [2, 0, 1];
    sortColors(nums);
    expect(nums).toEqual([0, 1, 2]);
  });

  it("handles a single element", () => {
    const nums = [1];
    sortColors(nums);
    expect(nums).toEqual([1]);
  });

  it("handles all the same color", () => {
    const nums = [2, 2, 2, 2];
    sortColors(nums);
    expect(nums).toEqual([2, 2, 2, 2]);
  });

  it("handles reverse order and preserves counts", () => {
    const nums = [2, 2, 1, 1, 0, 0, 2, 0];
    sortColors(nums);
    expect(nums).toEqual([0, 0, 0, 1, 1, 2, 2, 2]);
  });
});
