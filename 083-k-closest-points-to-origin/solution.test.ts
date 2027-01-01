import { describe, expect, it } from "vitest";
import { kClosest } from "./solution";

describe("kClosest", () => {
  it("solves the first example", () => {
    expect(
      kClosest(
        [
          [1, 3],
          [-2, 2],
        ],
        1,
      ),
    ).toEqual([[-2, 2]]);
  });

  it("solves the second example", () => {
    const result = kClosest(
      [
        [3, 3],
        [5, -1],
        [-2, 4],
      ],
      2,
    );
    expect(result).toHaveLength(2);
    expect(result).toContainEqual([3, 3]);
    expect(result).toContainEqual([-2, 4]);
  });

  it("returns all points when k equals the count", () => {
    const result = kClosest(
      [
        [1, 0],
        [0, 1],
      ],
      2,
    );
    expect(result).toHaveLength(2);
  });

  it("prefers the origin itself", () => {
    expect(
      kClosest(
        [
          [2, 2],
          [0, 0],
          [1, 1],
        ],
        1,
      ),
    ).toEqual([[0, 0]]);
  });

  it("does not mutate the input array", () => {
    const points = [
      [3, 3],
      [1, 1],
    ];
    kClosest(points, 1);
    expect(points).toEqual([
      [3, 3],
      [1, 1],
    ]);
  });
});
