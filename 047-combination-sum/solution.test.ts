import { describe, expect, it } from "vitest";
import { combinationSum } from "./solution";

function sorted(combos: number[][]): number[][] {
  return combos
    .map((combo) => [...combo].sort((a, b) => a - b))
    .sort((a, b) => a.join(",").localeCompare(b.join(",")));
}

describe("combinationSum", () => {
  it("solves the first example", () => {
    expect(sorted(combinationSum([2, 3, 6, 7], 7))).toEqual(
      sorted([[2, 2, 3], [7]]),
    );
  });

  it("solves the second example", () => {
    expect(sorted(combinationSum([2, 3, 5], 8))).toEqual(
      sorted([[2, 2, 2, 2], [2, 3, 3], [3, 5]]),
    );
  });

  it("solves the third example", () => {
    expect(combinationSum([2], 1)).toEqual([]);
  });

  it("allows reusing a single candidate many times", () => {
    expect(combinationSum([3], 9)).toEqual([[3, 3, 3]]);
  });

  it("returns the candidate itself when it equals the target", () => {
    expect(combinationSum([5, 10], 10)).toEqual([[5, 5], [10]]);
  });
});
