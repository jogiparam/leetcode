/**
 * LeetCode 98 — Validate Binary Search Tree (Medium)
 *
 * Return true if the tree is a valid BST: every node's left subtree
 * holds only smaller values and its right subtree only larger ones.
 *
 * Approach: DFS carrying an exclusive (low, high) bound down the
 * tree. Checking only parent/child pairs is not enough — a node deep
 * in a left subtree must also stay below every ancestor it branched
 * left from, which the bound captures.
 *
 * Time: O(n). Space: O(h) for the recursion stack.
 */
export interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export function isValidBST(root: TreeNode | null): boolean {
  function check(node: TreeNode | null, low: number, high: number): boolean {
    if (node === null) return true;
    if (node.val <= low || node.val >= high) return false;
    return (
      check(node.left, low, node.val) && check(node.right, node.val, high)
    );
  }

  return check(root, -Infinity, Infinity);
}
