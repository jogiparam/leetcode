/**
 * LeetCode 104 — Maximum Depth of Binary Tree (Easy)
 *
 * Given the root of a binary tree, return its maximum depth — the
 * number of nodes along the longest path from the root down to the
 * farthest leaf node.
 *
 * Approach: recurse. An empty tree has depth 0; any other node's depth
 * is one plus the deeper of its two subtrees.
 *
 * Time: O(n) — each node visited once. Space: O(h) — the recursion
 * stack, where h is the tree height (O(n) worst case for a skewed tree).
 */
export interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export function maxDepth(root: TreeNode | null): number {
  if (root === null) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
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
