/**
 * LeetCode 110 — Balanced Binary Tree (Easy)
 *
 * A height-balanced tree is one where the heights of the two
 * subtrees of every node differ by at most one.
 *
 * Approach: a single bottom-up DFS returns each subtree's
 * height, or -1 as soon as an imbalance is found so the check
 * short-circuits.
 *
 * Time: O(n). Space: O(h) for the recursion stack.
 */
export interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export function isBalanced(root: TreeNode | null): boolean {
  const height = (node: TreeNode | null): number => {
    if (node === null) return 0;
    const left = height(node.left);
    if (left === -1) return -1;
    const right = height(node.right);
    if (right === -1) return -1;
    if (Math.abs(left - right) > 1) return -1;
    return Math.max(left, right) + 1;
  };
  return height(root) !== -1;
}
