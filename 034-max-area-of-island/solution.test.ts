import { describe, expect, it } from "vitest";
import { maxAreaOfIsland } from "./solution";

describe("maxAreaOfIsland", () => {
  it("solves the classic example", () => {
    const grid = [
      [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
      [0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0],
      [0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
    ];
    expect(maxAreaOfIsland(grid)).toBe(6);
  });

  it("returns 0 when there is no land", () => {
    expect(maxAreaOfIsland([[0, 0, 0, 0, 0, 0, 0, 0]])).toBe(0);
  });

  it("counts a single cell", () => {
    expect(maxAreaOfIsland([[1]])).toBe(1);
  });

  it("does not connect diagonally", () => {
    expect(
      maxAreaOfIsland([
        [1, 0],
        [0, 1],
      ]),
    ).toBe(1);
  });

  it("picks the larger of two islands", () => {
    expect(
      maxAreaOfIsland([
        [1, 1, 0, 1],
        [0, 0, 0, 1],
        [0, 1, 0, 1],
      ]),
    ).toBe(3);
  });
});
