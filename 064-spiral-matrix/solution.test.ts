import { describe, expect, it } from "vitest";
import { spiralOrder } from "./solution";

describe("spiralOrder", () => {
  it("solves the first example", () => {
    expect(
      spiralOrder([
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
      ]),
    ).toEqual([1, 2, 3, 6, 9, 8, 7, 4, 5]);
  });

  it("solves the second example", () => {
    expect(
      spiralOrder([
        [1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12],
      ]),
    ).toEqual([1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]);
  });

  it("handles a single element", () => {
    expect(spiralOrder([[42]])).toEqual([42]);
  });

  it("handles a single row without revisiting it", () => {
    expect(spiralOrder([[1, 2, 3, 4]])).toEqual([1, 2, 3, 4]);
  });

  it("handles a single column without revisiting it", () => {
    expect(spiralOrder([[1], [2], [3]])).toEqual([1, 2, 3]);
  });

  it("handles a 2x2 matrix", () => {
    expect(
      spiralOrder([
        [1, 2],
        [3, 4],
      ]),
    ).toEqual([1, 2, 4, 3]);
  });

  it("returns an empty array for an empty matrix", () => {
    expect(spiralOrder([])).toEqual([]);
  });
});
