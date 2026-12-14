import { describe, expect, it } from "vitest";
import { isValidBST, type TreeNode } from "./solution";

function node(
  val: number,
  left: TreeNode | null = null,
  right: TreeNode | null = null,
): TreeNode {
  return { val, left, right };
}

describe("isValidBST", () => {
  it("accepts a valid BST", () => {
    expect(isValidBST(node(2, node(1), node(3)))).toBe(true);
  });

  it("rejects the classic invalid example", () => {
    // 4 sits in the right subtree of 5 but is smaller than 5.
    const root = node(5, node(1), node(4, node(3), node(6)));
    expect(isValidBST(root)).toBe(false);
  });

  it("rejects duplicates", () => {
    expect(isValidBST(node(2, node(2), node(3)))).toBe(false);
  });

  it("catches violations against a distant ancestor", () => {
    // 12 is a fine right child of 6, but exceeds the root 10 while
    // living in its left subtree.
    const root = node(10, node(5, null, node(12)), node(15));
    expect(isValidBST(root)).toBe(false);
  });

  it("handles empty and single-node trees", () => {
    expect(isValidBST(null)).toBe(true);
    expect(isValidBST(node(1))).toBe(true);
  });
});
