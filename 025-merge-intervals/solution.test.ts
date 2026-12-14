import { describe, expect, it } from "vitest";
import { merge } from "./solution";

describe("merge", () => {
  it("merges the classic example", () => {
    expect(
      merge([
        [1, 3],
        [2, 6],
        [8, 10],
        [15, 18],
      ]),
    ).toEqual([
      [1, 6],
      [8, 10],
      [15, 18],
    ]);
  });

  it("merges touching intervals", () => {
    expect(
      merge([
        [1, 4],
        [4, 5],
      ]),
    ).toEqual([[1, 5]]);
  });

  it("handles unsorted input", () => {
    expect(
      merge([
        [8, 10],
        [1, 3],
        [2, 6],
      ]),
    ).toEqual([
      [1, 6],
      [8, 10],
    ]);
  });

  it("absorbs fully contained intervals", () => {
    expect(
      merge([
        [1, 10],
        [2, 3],
        [4, 5],
      ]),
    ).toEqual([[1, 10]]);
  });

  it("handles a single interval and empty input", () => {
    expect(merge([[5, 7]])).toEqual([[5, 7]]);
    expect(merge([])).toEqual([]);
  });
});
