/**
 * LeetCode 226 — Invert Binary Tree (Easy)
 *
 * Given the root of a binary tree, invert it — swap every node's left
 * and right children — and return the root.
 *
 * Approach: recurse. At each node, swap its children, then invert
 * both subtrees. An empty tree inverts to itself.
 *
 * Time: O(n) — each node visited once. Space: O(h) — the recursion
 * stack, where h is the tree height.
 */
export interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export function invertTree(root: TreeNode | null): TreeNode | null {
  if (root === null) return null;
  const left = root.left;
  root.left = invertTree(root.right);
  root.right = invertTree(left);
  return root;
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

/** Reads a binary tree back out in level order (test helper). */
export function toLevelOrder(root: TreeNode | null): (number | null)[] {
  if (root === null) return [];
  const values: (number | null)[] = [];
  const queue: (TreeNode | null)[] = [root];
  while (queue.length > 0) {
    const node = queue.shift()!;
    if (node === null) {
      values.push(null);
    } else {
      values.push(node.val);
      queue.push(node.left, node.right);
    }
  }
  while (values.length > 0 && values[values.length - 1] === null) {
    values.pop();
  }
  return values;
}
