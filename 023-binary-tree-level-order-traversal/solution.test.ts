import { describe, expect, it } from "vitest";
import { levelOrder, type TreeNode } from "./solution";

function node(
  val: number,
  left: TreeNode | null = null,
  right: TreeNode | null = null,
): TreeNode {
  return { val, left, right };
}

describe("levelOrder", () => {
  it("traverses the classic example level by level", () => {
    const root = node(3, node(9), node(20, node(15), node(7)));
    expect(levelOrder(root)).toEqual([[3], [9, 20], [15, 7]]);
  });

  it("handles a single node", () => {
    expect(levelOrder(node(1))).toEqual([[1]]);
  });

  it("handles an empty tree", () => {
    expect(levelOrder(null)).toEqual([]);
  });

  it("handles a skewed tree", () => {
    const root = node(1, null, node(2, null, node(3)));
    expect(levelOrder(root)).toEqual([[1], [2], [3]]);
  });

  it("keeps left-to-right order with missing children", () => {
    const root = node(1, node(2, null, node(4)), node(3));
    expect(levelOrder(root)).toEqual([[1], [2, 3], [4]]);
  });
});
