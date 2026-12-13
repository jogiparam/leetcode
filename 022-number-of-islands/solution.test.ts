import { describe, expect, it } from "vitest";
import { numIslands } from "./solution";

describe("numIslands", () => {
  it("counts one connected island", () => {
    expect(
      numIslands([
        ["1", "1", "1", "1", "0"],
        ["1", "1", "0", "1", "0"],
        ["1", "1", "0", "0", "0"],
        ["0", "0", "0", "0", "0"],
      ]),
    ).toBe(1);
  });

  it("counts separated islands", () => {
    expect(
      numIslands([
        ["1", "1", "0", "0", "0"],
        ["1", "1", "0", "0", "0"],
        ["0", "0", "1", "0", "0"],
        ["0", "0", "0", "1", "1"],
      ]),
    ).toBe(3);
  });

  it("does not connect land diagonally", () => {
    expect(
      numIslands([
        ["1", "0"],
        ["0", "1"],
      ]),
    ).toBe(2);
  });

  it("returns zero for all water", () => {
    expect(
      numIslands([
        ["0", "0"],
        ["0", "0"],
      ]),
    ).toBe(0);
  });

  it("does not mutate the input grid", () => {
    const grid = [
      ["1", "0"],
      ["0", "1"],
    ];
    numIslands(grid);
    expect(grid).toEqual([
      ["1", "0"],
      ["0", "1"],
    ]);
  });
});
