import { describe, expect, it } from "vitest";
import { diameterOfBinaryTree, fromLevelOrder } from "./solution";

describe("diameterOfBinaryTree", () => {
  it("solves the first example", () => {
    expect(diameterOfBinaryTree(fromLevelOrder([1, 2, 3, 4, 5]))).toBe(3);
  });

  it("solves the second example", () => {
    expect(diameterOfBinaryTree(fromLevelOrder([1, 2]))).toBe(1);
  });

  it("returns 0 for a single node", () => {
    expect(diameterOfBinaryTree(fromLevelOrder([1]))).toBe(0);
  });

  it("returns 0 for an empty tree", () => {
    expect(diameterOfBinaryTree(null)).toBe(0);
  });

  it("finds a diameter that does not pass through the root", () => {
    // Balanced subtree under the left child; root has no right side.
    const root = fromLevelOrder([1, 2, null, 4, 5, 6, 7, 8, 9]);
    expect(diameterOfBinaryTree(root)).toBe(4);
  });
});
