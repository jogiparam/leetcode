import { describe, expect, it } from "vitest";
import { isBalanced, type TreeNode } from "./solution";

const node = (
  val: number,
  left: TreeNode | null = null,
  right: TreeNode | null = null,
): TreeNode => ({ val, left, right });

describe("isBalanced", () => {
  it("solves the first example", () => {
    // [3,9,20,null,null,15,7]
    const root = node(3, node(9), node(20, node(15), node(7)));
    expect(isBalanced(root)).toBe(true);
  });

  it("solves the second example", () => {
    // [1,2,2,3,3,null,null,4,4]
    const root = node(
      1,
      node(2, node(3, node(4), node(4)), node(3)),
      node(2),
    );
    expect(isBalanced(root)).toBe(false);
  });

  it("treats an empty tree as balanced", () => {
    expect(isBalanced(null)).toBe(true);
  });

  it("rejects a skewed chain", () => {
    const root = node(1, node(2, node(3)));
    expect(isBalanced(root)).toBe(false);
  });

  it("accepts a single node with one child", () => {
    expect(isBalanced(node(1, node(2)))).toBe(true);
  });
});
