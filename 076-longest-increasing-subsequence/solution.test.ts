import { describe, expect, it } from "vitest";
import { lengthOfLIS } from "./solution";

describe("lengthOfLIS", () => {
  it("solves the first example", () => {
    expect(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])).toBe(4);
  });

  it("solves the second example", () => {
    expect(lengthOfLIS([0, 1, 0, 3, 2, 3])).toBe(4);
  });

  it("solves the third example", () => {
    expect(lengthOfLIS([7, 7, 7, 7, 7, 7, 7])).toBe(1);
  });

  it("handles a strictly decreasing array", () => {
    expect(lengthOfLIS([5, 4, 3, 2, 1])).toBe(1);
  });

  it("handles a strictly increasing array", () => {
    expect(lengthOfLIS([1, 2, 3, 4, 5])).toBe(5);
  });

  it("handles a single element", () => {
    expect(lengthOfLIS([9])).toBe(1);
  });
});
