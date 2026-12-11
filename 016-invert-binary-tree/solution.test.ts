import { describe, expect, it } from "vitest";
import { fromLevelOrder, invertTree, toLevelOrder } from "./solution";

describe("invertTree", () => {
  it("inverts the classic example", () => {
    const root = fromLevelOrder([4, 2, 7, 1, 3, 6, 9]);
    expect(toLevelOrder(invertTree(root))).toEqual([4, 7, 2, 9, 6, 3, 1]);
  });

  it("returns null for an empty tree", () => {
    expect(invertTree(null)).toBe(null);
  });

  it("leaves a single node unchanged", () => {
    expect(toLevelOrder(invertTree(fromLevelOrder([1])))).toEqual([1]);
  });

  it("inverts a two-level tree", () => {
    expect(toLevelOrder(invertTree(fromLevelOrder([2, 1, 3])))).toEqual([2, 3, 1]);
  });

  it("inverting twice restores the original tree", () => {
    const root = fromLevelOrder([4, 2, 7, 1, 3, 6, 9]);
    expect(toLevelOrder(invertTree(invertTree(root)))).toEqual([4, 2, 7, 1, 3, 6, 9]);
  });
});
