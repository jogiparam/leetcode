import { describe, expect, it } from "vitest";
import { permute } from "./solution";

function sorted(permutations: number[][]): string[] {
  return permutations.map((p) => p.join(",")).sort();
}

describe("permute", () => {
  it("solves the classic example", () => {
    expect(sorted(permute([1, 2, 3]))).toEqual(
      sorted([
        [1, 2, 3],
        [1, 3, 2],
        [2, 1, 3],
        [2, 3, 1],
        [3, 1, 2],
        [3, 2, 1],
      ]),
    );
  });

  it("handles two elements", () => {
    expect(sorted(permute([0, 1]))).toEqual(sorted([[0, 1], [1, 0]]));
  });

  it("handles a single element", () => {
    expect(permute([7])).toEqual([[7]]);
  });

  it("returns n! permutations for four elements", () => {
    const result = permute([1, 2, 3, 4]);
    expect(result).toHaveLength(24);
    expect(new Set(sorted(result)).size).toBe(24);
  });

  it("handles negative numbers", () => {
    expect(sorted(permute([-1, 2]))).toEqual(sorted([[-1, 2], [2, -1]]));
  });
});
