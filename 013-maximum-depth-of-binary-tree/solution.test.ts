import { describe, expect, it } from "vitest";
import { fromLevelOrder, maxDepth } from "./solution";

describe("maxDepth", () => {
  it("returns 0 for an empty tree", () => {
    expect(maxDepth(null)).toBe(0);
  });

  it("returns 1 for a single node", () => {
    expect(maxDepth(fromLevelOrder([1]))).toBe(1);
  });

  it("returns 3 for the classic example", () => {
    expect(maxDepth(fromLevelOrder([3, 9, 20, null, null, 15, 7]))).toBe(3);
  });

  it("counts a skewed tree by its length", () => {
    expect(maxDepth(fromLevelOrder([1, null, 2, null, 3]))).toBe(3);
  });

  it("returns 3 for a balanced tree of five nodes", () => {
    expect(maxDepth(fromLevelOrder([1, 2, 3, 4, 5]))).toBe(3);
  });
});
