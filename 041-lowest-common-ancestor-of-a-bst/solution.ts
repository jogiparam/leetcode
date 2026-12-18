/**
 * LeetCode 235 — Lowest Common Ancestor of a Binary Search Tree
 * (Medium)
 *
 * Given a binary search tree and two nodes p and q in it, return
 * their lowest common ancestor — the deepest node that has both
 * p and q in its subtree (a node counts as its own descendant).
 *
 * Approach: walk down from the root using the BST ordering. If
 * both values are smaller than the current node, the answer is in
 * the left subtree; if both are larger, the right. Otherwise the
 * paths split here, so the current node is the LCA.
 *
 * Time: O(h). Space: O(1) — iterative.
 */
export interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export function lowestCommonAncestor(
  root: TreeNode | null,
  p: TreeNode,
  q: TreeNode,
): TreeNode | null {
  let node = root;
  while (node !== null) {
    if (p.val < node.val && q.val < node.val) {
      node = node.left;
    } else if (p.val > node.val && q.val > node.val) {
      node = node.right;
    } else {
      return node;
    }
  }
  return null;
}

/** Builds a binary tree from a level-order array (`null` = missing child). */
export function fromLevelOrder(values: (number | null)[]): TreeNode | null {
  if (values.length === 0 || values[0] === null) return null;
  const root: TreeNode = { val: values[0], left: null, right: null };
  const queue: TreeNode[] = [root];
  let i = 1;
  while (i < values.length) {
    const node = queue.shift()!;
    if (i < values.length && values[i] !== null) {
      node.left = { val: values[i] as number, left: null, right: null };
      queue.push(node.left);
    }
    i++;
    if (i < values.length && values[i] !== null) {
      node.right = { val: values[i] as number, left: null, right: null };
      queue.push(node.right);
    }
    i++;
  }
  return root;
}
