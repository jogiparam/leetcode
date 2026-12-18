import { describe, expect, it } from "vitest";
import { fromLevelOrder, lowestCommonAncestor, type TreeNode } from "./solution";

function node(val: number): TreeNode {
  return { val, left: null, right: null };
}

describe("lowestCommonAncestor", () => {
  const root = fromLevelOrder([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]);

  it("solves the first example", () => {
    expect(lowestCommonAncestor(root, node(2), node(8))?.val).toBe(6);
  });

  it("solves the second example", () => {
    expect(lowestCommonAncestor(root, node(2), node(4))?.val).toBe(2);
  });

  it("handles the root being one of the nodes", () => {
    expect(lowestCommonAncestor(root, node(6), node(5))?.val).toBe(6);
  });

  it("finds an ancestor deep in one subtree", () => {
    expect(lowestCommonAncestor(root, node(3), node(5))?.val).toBe(4);
  });

  it("handles a two-node tree", () => {
    const small = fromLevelOrder([2, 1]);
    expect(lowestCommonAncestor(small, node(2), node(1))?.val).toBe(2);
  });
});
