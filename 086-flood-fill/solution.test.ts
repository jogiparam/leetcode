import { describe, expect, it } from "vitest";
import { floodFill } from "./solution";

describe("floodFill", () => {
  it("solves the first example", () => {
    expect(
      floodFill(
        [
          [1, 1, 1],
          [1, 1, 0],
          [1, 0, 1],
        ],
        1,
        1,
        2,
      ),
    ).toEqual([
      [2, 2, 2],
      [2, 2, 0],
      [2, 0, 1],
    ]);
  });

  it("solves the second example (same color)", () => {
    expect(
      floodFill(
        [
          [0, 0, 0],
          [0, 0, 0],
        ],
        0,
        0,
        0,
      ),
    ).toEqual([
      [0, 0, 0],
      [0, 0, 0],
    ]);
  });

  it("does not cross diagonal-only connections", () => {
    expect(
      floodFill(
        [
          [1, 0],
          [0, 1],
        ],
        0,
        0,
        5,
      ),
    ).toEqual([
      [5, 0],
      [0, 1],
    ]);
  });

  it("handles a single pixel", () => {
    expect(floodFill([[7]], 0, 0, 3)).toEqual([[3]]);
  });

  it("does not mutate the input image", () => {
    const image = [
      [1, 1],
      [1, 1],
    ];
    floodFill(image, 0, 0, 9);
    expect(image).toEqual([
      [1, 1],
      [1, 1],
    ]);
  });
});
