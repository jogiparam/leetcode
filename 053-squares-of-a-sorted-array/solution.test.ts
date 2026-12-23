import { describe, expect, it } from "vitest";
import { sortedSquares } from "./solution";

describe("sortedSquares", () => {
  it("solves the first example", () => {
    expect(sortedSquares([-4, -1, 0, 3, 10])).toEqual([0, 1, 9, 16, 100]);
  });

  it("solves the second example", () => {
    expect(sortedSquares([-7, -3, 2, 3, 11])).toEqual([4, 9, 9, 49, 121]);
  });

  it("handles all negative numbers", () => {
    expect(sortedSquares([-5, -3, -1])).toEqual([1, 9, 25]);
  });

  it("handles all positive numbers", () => {
    expect(sortedSquares([1, 2, 3])).toEqual([1, 4, 9]);
  });

  it("handles a single element", () => {
    expect(sortedSquares([-2])).toEqual([4]);
  });

  it("handles zeros and duplicates", () => {
    expect(sortedSquares([-1, 0, 0, 1])).toEqual([0, 0, 1, 1]);
  });
});
