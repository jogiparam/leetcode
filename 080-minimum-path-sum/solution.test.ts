import { describe, expect, it } from "vitest";
import { minPathSum } from "./solution";

describe("minPathSum", () => {
  it("solves the first example", () => {
    expect(
      minPathSum([
        [1, 3, 1],
        [1, 5, 1],
        [4, 2, 1],
      ]),
    ).toBe(7);
  });

  it("solves the second example", () => {
    expect(
      minPathSum([
        [1, 2, 3],
        [4, 5, 6],
      ]),
    ).toBe(12);
  });

  it("handles a single cell", () => {
    expect(minPathSum([[5]])).toBe(5);
  });

  it("handles a single row", () => {
    expect(minPathSum([[1, 2, 3]])).toBe(6);
  });

  it("handles a single column", () => {
    expect(minPathSum([[1], [2], [3]])).toBe(6);
  });

  it("prefers the cheaper detour over a greedy step", () => {
    expect(
      minPathSum([
        [1, 2, 100],
        [1, 1, 100],
        [1, 1, 1],
      ]),
    ).toBe(5);
  });
});
