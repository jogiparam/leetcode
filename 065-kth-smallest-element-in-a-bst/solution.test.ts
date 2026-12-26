import { describe, expect, it } from "vitest";
import { fromLevelOrder, kthSmallest } from "./solution";

describe("kthSmallest", () => {
  it("solves the first example", () => {
    expect(kthSmallest(fromLevelOrder([3, 1, 4, null, 2]), 1)).toBe(1);
  });

  it("solves the second example", () => {
    expect(kthSmallest(fromLevelOrder([5, 3, 6, 2, 4, null, null, 1]), 3)).toBe(
      3,
    );
  });

  it("returns the root of a single-node tree for k = 1", () => {
    expect(kthSmallest(fromLevelOrder([7]), 1)).toBe(7);
  });

  it("finds the largest value when k equals the node count", () => {
    expect(kthSmallest(fromLevelOrder([5, 3, 6, 2, 4, null, null, 1]), 6)).toBe(
      6,
    );
  });

  it("walks a right-skewed tree in order", () => {
    expect(kthSmallest(fromLevelOrder([1, null, 2, null, 3]), 2)).toBe(2);
  });

  it("walks a left-skewed tree in order", () => {
    expect(kthSmallest(fromLevelOrder([3, 2, null, 1]), 1)).toBe(1);
  });

  it("throws when k is larger than the node count", () => {
    expect(() => kthSmallest(fromLevelOrder([2, 1, 3]), 4)).toThrow();
  });
});
