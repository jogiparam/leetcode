import { describe, expect, it } from "vitest";
import { subsets } from "./solution";

function normalized(sets: number[][]): string[] {
  return sets.map((s) => [...s].sort((a, b) => a - b).join(",")).sort();
}

describe("subsets", () => {
  it("solves the classic example", () => {
    expect(normalized(subsets([1, 2, 3]))).toEqual(
      normalized([[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]),
    );
  });

  it("handles a single element", () => {
    expect(normalized(subsets([0]))).toEqual(normalized([[], [0]]));
  });

  it("returns 2^n unique subsets for four elements", () => {
    const result = subsets([1, 2, 3, 4]);
    expect(result).toHaveLength(16);
    expect(new Set(normalized(result)).size).toBe(16);
  });

  it("handles negative numbers", () => {
    expect(normalized(subsets([-1, 2]))).toEqual(
      normalized([[], [-1], [2], [-1, 2]]),
    );
  });
});
