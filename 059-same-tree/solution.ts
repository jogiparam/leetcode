/**
 * LeetCode 100 — Same Tree (Easy)
 *
 * Given the roots of two binary trees, return whether they are the
 * same tree: identical structure with equal values at every node.
 *
 * Approach: recurse on both trees in lockstep. Both empty is a match,
 * exactly one empty is not, and otherwise the values must agree and
 * both pairs of subtrees must match.
 *
 * Time: O(n). Space: O(h) — the recursion stack, where h is the
 * tree height (O(n) worst case for a skewed tree).
 */
export interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
  if (p === null || q === null) return p === q;
  if (p.val !== q.val) return false;
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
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
