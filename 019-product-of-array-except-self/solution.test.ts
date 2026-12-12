import { describe, expect, it } from "vitest";
import { productExceptSelf } from "./solution";

describe("productExceptSelf", () => {
  it("handles the classic example", () => {
    expect(productExceptSelf([1, 2, 3, 4])).toEqual([24, 12, 8, 6]);
  });

  it("handles negative numbers and a zero", () => {
    expect(productExceptSelf([-1, 1, 0, -3, 3])).toEqual([0, 0, 9, 0, 0]);
  });

  it("returns zeros everywhere when there are two zeros", () => {
    expect(productExceptSelf([0, 0, 5])).toEqual([0, 0, 0]);
  });

  it("handles a two-element array", () => {
    expect(productExceptSelf([4, 5])).toEqual([5, 4]);
  });

  it("does not mutate the input", () => {
    const nums = [2, 3, 4];
    productExceptSelf(nums);
    expect(nums).toEqual([2, 3, 4]);
  });
});
