import { describe, expect, it } from "vitest";
import { rotate } from "./solution";

describe("rotate", () => {
  it("solves the first example", () => {
    const nums = [1, 2, 3, 4, 5, 6, 7];
    rotate(nums, 3);
    expect(nums).toEqual([5, 6, 7, 1, 2, 3, 4]);
  });

  it("solves the second example", () => {
    const nums = [-1, -100, 3, 99];
    rotate(nums, 2);
    expect(nums).toEqual([3, 99, -1, -100]);
  });

  it("handles k larger than the array", () => {
    const nums = [1, 2];
    rotate(nums, 3);
    expect(nums).toEqual([2, 1]);
  });

  it("leaves the array unchanged when k is a multiple of n", () => {
    const nums = [1, 2, 3];
    rotate(nums, 6);
    expect(nums).toEqual([1, 2, 3]);
  });

  it("handles a single element", () => {
    const nums = [42];
    rotate(nums, 5);
    expect(nums).toEqual([42]);
  });
});
