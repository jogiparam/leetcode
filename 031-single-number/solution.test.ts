import { describe, expect, it } from "vitest";
import { singleNumber } from "./solution";

describe("singleNumber", () => {
  it("solves the classic examples", () => {
    expect(singleNumber([2, 2, 1])).toBe(1);
    expect(singleNumber([4, 1, 2, 1, 2])).toBe(4);
  });

  it("handles a single element", () => {
    expect(singleNumber([7])).toBe(7);
  });

  it("handles negative numbers", () => {
    expect(singleNumber([-3, 5, -3])).toBe(5);
    expect(singleNumber([9, -9, 9])).toBe(-9);
  });

  it("handles zero as the single number", () => {
    expect(singleNumber([8, 0, 8])).toBe(0);
  });
});
