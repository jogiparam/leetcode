import { describe, expect, it } from "vitest";
import { inorderTraversal, type TreeNode } from "./solution";

function node(
  val: number,
  left: TreeNode | null = null,
  right: TreeNode | null = null,
): TreeNode {
  return { val, left, right };
}

describe("inorderTraversal", () => {
  it("solves the first example", () => {
    // [1,null,2,3]
    const root = node(1, null, node(2, node(3)));
    expect(inorderTraversal(root)).toEqual([1, 3, 2]);
  });

  it("returns an empty array for an empty tree", () => {
    expect(inorderTraversal(null)).toEqual([]);
  });

  it("returns the single node value", () => {
    expect(inorderTraversal(node(1))).toEqual([1]);
  });

  it("traverses a balanced tree in sorted order for a BST", () => {
    const root = node(4, node(2, node(1), node(3)), node(6, node(5), node(7)));
    expect(inorderTraversal(root)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("handles a left-skewed tree", () => {
    const root = node(3, node(2, node(1)));
    expect(inorderTraversal(root)).toEqual([1, 2, 3]);
  });
});
